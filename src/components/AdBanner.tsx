import React from 'react';
import { View, StyleSheet } from 'react-native';
import { ADS_ENABLED, AD_UNIT_IDS } from '../config/ads';

let BannerAd: any = null;
let BannerAdSize: any = null;

try {
  const ads = require('react-native-google-mobile-ads');
  BannerAd = ads.BannerAd;
  BannerAdSize = ads.BannerAdSize;
} catch {
  // Ads not available (e.g. running in Expo Go)
}

export const AdBanner = () => {
  if (!ADS_ENABLED || !BannerAd || !BannerAdSize) {
    return null;
  }

  return (
    <View style={styles.container}>
      <BannerAd
        unitId={AD_UNIT_IDS.banner}
        size={BannerAdSize.ANCHORED_ADAPTIVE_BANNER}
        requestOptions={{ requestNonPersonalizedAdsOnly: true }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginVertical: 8,
  },
});
