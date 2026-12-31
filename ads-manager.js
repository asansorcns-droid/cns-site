/* CNS Yazılım — Merkezi Google H5 Games Ads (Ad Placement API) yöneticisi.
 *
 * Oyunlar bu dosyadaki window.cnsAds yardımcılarını çağırır:
 *   cnsAds.showInterstitialAd(name, onComplete)
 *   cnsAds.showRewardedAd(name, onRewardEarned, onClosed)
 *   cnsAds.showInterstitial(name) -> Promise<'viewed'|'dismissed'|'unavailable'|...>
 *   cnsAds.showRewarded(name)     -> Promise<'rewarded'|'dismissed'|'unavailable'|...>
 *
 * Reklam yüklenemezse, reklam engelleyici varsa ya da Google kodu hiç
 * yüklenmediyse geri çağrılar hemen çalışır; oyun asla beklemez/donmaz.
 */
(function (global) {
  'use strict';

  var LOG_PREFIX = '[CNS Ads]';
  var AD_TIMEOUT_MS = 60000;
  var RETRY_DELAY_MS = 1500;
  var busy = false;

  function log() {
    try {
      var args = Array.prototype.slice.call(arguments);
      args.unshift(LOG_PREFIX);
      console.log.apply(console, args);
    } catch (_err) {
      /* konsol yoksa sessiz geç */
    }
  }

  function warn() {
    try {
      var args = Array.prototype.slice.call(arguments);
      args.unshift(LOG_PREFIX);
      console.warn.apply(console, args);
    } catch (_err) {
      /* yoksay */
    }
  }

  function safeCall(fn, arg) {
    if (typeof fn !== 'function') return;
    try {
      fn(arg);
    } catch (err) {
      warn('callback hatası:', err);
    }
  }

  function hasAdBreak() {
    return typeof global.adBreak === 'function' || typeof global.adConfig === 'function';
  }

  function pushAdBreak(options) {
    var fn = typeof global.adBreak === 'function'
      ? global.adBreak
      : (typeof global.adConfig === 'function' ? global.adConfig : null);
    if (!fn) return false;
    try {
      fn(options);
      return true;
    } catch (err) {
      warn('adBreak çağrısı başarısız:', err);
      return false;
    }
  }

  // Reklam hazır değilse adConfig ile ön yüklemeyi tazele.
  function preloadAdBreaks() {
    var fn = typeof global.adConfig === 'function'
      ? global.adConfig
      : (typeof global.adBreak === 'function' ? global.adBreak : null);
    if (!fn) return false;
    try {
      fn({ preloadAdBreaks: 'on' });
      log('adConfig({ preloadAdBreaks: on }) tetiklendi');
      return true;
    } catch (err) {
      warn('adConfig preload başarısız:', err);
      return false;
    }
  }

  function dispatch(eventName, detail) {
    try {
      if (typeof global.dispatchEvent === 'function' && typeof global.CustomEvent === 'function') {
        global.dispatchEvent(new global.CustomEvent(eventName, { detail: detail || {} }));
      }
    } catch (_err) {
      /* yoksay */
    }
  }

  // Reklam sırasında sayfadaki medya öğelerini duraklat, sonra sürdür.
  function pauseMedia() {
    try {
      var media = document.querySelectorAll('audio, video');
      for (var i = 0; i < media.length; i++) {
        var el = media[i];
        if (el && !el.paused && !el.ended) {
          try {
            el.setAttribute('data-cns-ad-paused', '1');
            el.pause();
          } catch (_err) {
            /* yoksay */
          }
        }
      }
    } catch (_err) {
      /* yoksay */
    }
  }

  function resumeMedia() {
    try {
      var media = document.querySelectorAll('audio[data-cns-ad-paused="1"], video[data-cns-ad-paused="1"]');
      for (var i = 0; i < media.length; i++) {
        var el = media[i];
        el.removeAttribute('data-cns-ad-paused');
        try {
          var p = el.play();
          if (p && typeof p.catch === 'function') p.catch(function () {});
        } catch (_err) {
          /* yoksay */
        }
      }
    } catch (_err) {
      /* yoksay */
    }
  }

  /**
   * Geçiş reklamı (bölüm sonu / Game Over).
   * beforeAd: medya duraklatılır + 'cns:ad-start' olayı yayınlanır.
   * afterAd / adBreakDone: medya sürdürülür + 'cns:ad-end' olayı yayınlanır.
   * onComplete(result): reklam kapanınca ya da reklam yoksa hemen çağrılır.
   * breakStatus 'notReady' dönerse 1 kez preload tazelenir ve kısa bir
   * gecikmeyle yeniden denenir.
   */
  function showInterstitialAd(name, onComplete) {
    var placement = String(name || 'interstitial');
    var finished = false;
    var started = false;
    var retried = false;
    var timer = null;

    function finish(result) {
      if (finished) return;
      finished = true;
      if (timer !== null) {
        clearTimeout(timer);
        timer = null;
      }
      busy = false;
      resumeMedia();
      dispatch('cns:ad-end', { name: placement, result: result, kind: 'interstitial' });
      log('geçiş reklamı bitti:', placement, result);
      safeCall(onComplete, result);
    }

    function retryOnce(reason) {
      if (retried) return false;
      retried = true;
      if (timer !== null) {
        clearTimeout(timer);
        timer = null;
      }
      log('geçiş reklamı hazır değil (' + reason + '), preload tazeleniyor:', placement);
      preloadAdBreaks();
      timer = setTimeout(function () {
        timer = null;
        log('geçiş reklamı yeniden deneniyor:', placement);
        attempt();
      }, RETRY_DELAY_MS);
      return true;
    }

    function attempt() {
      started = false;
      timer = setTimeout(function () {
        log('geçiş reklamı zaman aşımı, oyun devam ediyor:', placement);
        finish('timeout');
      }, AD_TIMEOUT_MS);

      log('geçiş reklamı isteniyor:', placement);
      var pushed = pushAdBreak({
        type: 'next',
        name: placement,
        beforeAd: function () {
          started = true;
          pauseMedia();
          dispatch('cns:ad-start', { name: placement, kind: 'interstitial' });
          log('geçiş reklamı açıldı:', placement);
        },
        afterAd: function () {
          resumeMedia();
        },
        adBreakDone: function (placementInfo) {
          var status = placementInfo && placementInfo.breakStatus ? placementInfo.breakStatus : 'done';
          log('adBreakDone (geçiş):', placement, status);
          if (status === 'notReady') {
            if (retryOnce('notReady')) return;
            finish('unavailable');
          } else if (status === 'error' || status === 'timeout') {
            finish('unavailable');
          } else if (status === 'dismissed') {
            finish('dismissed');
          } else {
            finish(started || status === 'viewed' ? 'viewed' : 'unavailable');
          }
        }
      });

      if (!pushed) {
        if (retryOnce('adBreak yok')) return;
        finish('unavailable');
      }
    }

    if (busy) {
      log('geçiş reklamı atlandı (başka reklam açık):', placement);
      finish('busy');
      return;
    }
    if (!hasAdBreak()) {
      log('geçiş reklamı yok (AdSense kodu yüklenmedi), oyun devam ediyor:', placement);
      finish('unavailable');
      return;
    }

    busy = true;
    attempt();
  }

  /**
   * Ödüllü reklam (ekstra can, devam etme hakkı, bonus puan).
   * Sadece adViewed tetiklenirse onRewardEarned() çalışır.
   * Erken kapatılırsa (adDismissed) ödül verilmez.
   * onClosed(result): reklam kapanınca ya da reklam yoksa hemen çağrılır.
   * breakStatus 'notReady' dönerse 1 kez preload tazelenir ve kısa bir
   * gecikmeyle yeniden denenir.
   */
  function showRewardedAd(name, onRewardEarned, onClosed) {
    var placement = String(name || 'rewarded');
    var finished = false;
    var earned = false;
    var started = false;
    var retried = false;
    var timer = null;

    function finish(result) {
      if (finished) return;
      finished = true;
      if (timer !== null) {
        clearTimeout(timer);
        timer = null;
      }
      busy = false;
      resumeMedia();
      var finalResult = earned ? 'rewarded' : result;
      if (earned) {
        log('ödül kazanıldı (adViewed):', placement);
        safeCall(onRewardEarned);
      }
      dispatch('cns:ad-end', { name: placement, result: finalResult, kind: 'rewarded' });
      log('ödüllü reklam bitti:', placement, finalResult);
      safeCall(onClosed, finalResult);
    }

    function retryOnce(reason) {
      if (retried) return false;
      retried = true;
      if (timer !== null) {
        clearTimeout(timer);
        timer = null;
      }
      log('ödüllü reklam hazır değil (' + reason + '), preload tazeleniyor:', placement);
      preloadAdBreaks();
      timer = setTimeout(function () {
        timer = null;
        log('ödüllü reklam yeniden deneniyor:', placement);
        attempt();
      }, RETRY_DELAY_MS);
      return true;
    }

    function attempt() {
      started = false;
      timer = setTimeout(function () {
        log('ödüllü reklam zaman aşımı:', placement);
        finish(earned ? 'rewarded' : 'timeout');
      }, AD_TIMEOUT_MS);

      log('ödüllü reklam isteniyor:', placement);
      var pushed = pushAdBreak({
        type: 'reward',
        name: placement,
        beforeAd: function () {
          started = true;
          pauseMedia();
          dispatch('cns:ad-start', { name: placement, kind: 'rewarded' });
        },
        beforeReward: function (showAdFn) {
          log('ödüllü reklam gösteriliyor:', placement);
          try {
            if (typeof showAdFn === 'function') showAdFn();
          } catch (err) {
            warn('ödüllü reklam açılamadı:', err);
          }
        },
        adViewed: function () {
          earned = true;
          log('adViewed:', placement);
        },
        adDismissed: function () {
          log('adDismissed (erken kapatıldı):', placement);
          finish(earned ? 'rewarded' : 'dismissed');
        },
        afterAd: function () {
          resumeMedia();
        },
        adBreakDone: function (placementInfo) {
          var status = placementInfo && placementInfo.breakStatus ? placementInfo.breakStatus : 'done';
          log('adBreakDone (ödüllü):', placement, status);
          if (earned) {
            finish('rewarded');
          } else if (status === 'notReady') {
            if (retryOnce('notReady')) return;
            finish('unavailable');
          } else if (status === 'error' || status === 'timeout') {
            finish('unavailable');
          } else {
            finish(started || status === 'viewed' ? 'dismissed' : 'unavailable');
          }
        }
      });

      if (!pushed) {
        if (retryOnce('adBreak yok')) return;
        finish('unavailable');
      }
    }

    if (busy) {
      log('ödüllü reklam atlandı (başka reklam açık):', placement);
      finish('busy');
      return;
    }
    if (!hasAdBreak()) {
      log('ödüllü reklam yok (AdSense kodu yüklenmedi), ödül verilmedi:', placement);
      finish('unavailable');
      return;
    }

    busy = true;
    attempt();
  }

  // Dart/Flutter köprüsü için Promise döndüren sarmalayıcılar.
  function showInterstitial(name) {
    return new Promise(function (resolve) {
      showInterstitialAd(name, function (result) {
        resolve(result || 'unavailable');
      });
    });
  }

  function showRewarded(name) {
    return new Promise(function (resolve) {
      showRewardedAd(
        name,
        function () {
          resolve('rewarded');
        },
        function (result) {
          resolve(result === 'rewarded' ? 'rewarded' : (result || 'dismissed'));
        }
      );
    });
  }

  function isAvailable() {
    return hasAdBreak();
  }

  global.cnsAds = {
    version: '1.1.0',
    testMode: true, // NOT: Google H5 onayı gelince test modu kapatılacak.
    isAvailable: isAvailable,
    showInterstitialAd: showInterstitialAd,
    showRewardedAd: showRewardedAd,
    showInterstitial: showInterstitial,
    showRewarded: showRewarded
  };

  log('ads-manager hazır. AdSense hazır mı?', isAvailable());
})(typeof window !== 'undefined' ? window : this);
