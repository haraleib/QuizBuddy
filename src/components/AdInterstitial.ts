import { ADS_ENABLED, AD_UNIT_IDS } from '../config/ads';

let InterstitialAd: any = null;
let AdEventType: any = null;

try {
  const ads = require('react-native-google-mobile-ads');
  InterstitialAd = ads.InterstitialAd;
  AdEventType = ads.AdEventType;
} catch {
  // Ads not available (e.g. running in Expo Go)
}

let interstitial: any = null;
let loaded = false;

const load = () => {
  if (!ADS_ENABLED || !InterstitialAd || !AdEventType) return;

  interstitial = InterstitialAd.createForAdRequest(AD_UNIT_IDS.interstitial, {
    requestNonPersonalizedAdsOnly: true,
  });

  interstitial.addAdEventListener(AdEventType.LOADED, () => {
    loaded = true;
  });

  interstitial.addAdEventListener(AdEventType.CLOSED, () => {
    loaded = false;
    load(); // Pre-load next one
  });

  interstitial.load();
};

export const AdInterstitial = {
  preload: () => { load(); },

  show: () => {
    if (!ADS_ENABLED || !loaded || !interstitial) return;
    interstitial.show();
    loaded = false;
  },
};
