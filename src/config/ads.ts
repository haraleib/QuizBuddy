// Ad configuration — flip ADS_ENABLED to true when ready to show ads.
// Replace TEST ad unit IDs with your real AdMob IDs before production release.

export const ADS_ENABLED = false;

export const AD_UNIT_IDS = {
  banner: __DEV__
    ? 'ca-app-pub-3940256099942544/6300978111' // Google test banner
    : 'YOUR_PRODUCTION_BANNER_AD_UNIT_ID',
  interstitial: __DEV__
    ? 'ca-app-pub-3940256099942544/1033173712' // Google test interstitial
    : 'YOUR_PRODUCTION_INTERSTITIAL_AD_UNIT_ID',
};
