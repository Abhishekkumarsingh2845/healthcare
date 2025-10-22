import React from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  Dimensions,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { useRoute, useNavigation } from '@react-navigation/native';
import { moderateVerticalScale } from 'react-native-size-matters';

import WrapperComponent from '../../Component/WrapperComponent';
import CustomHeader from '../../Custom/CustomHeader';
import { FontConstants } from '../../utils/fonts';
import { getBannerDetail } from '../../Api/Home/home';

const { width, height } = Dimensions.get('window');

export default function VisaScreen() {
  const route = useRoute();
  const navigation = useNavigation<any>();
  const { bannerId } = route.params;

  const { data: bannerDetail, isLoading, error } = useQuery({
    queryKey: ['bannerDetail', bannerId],
    queryFn: () => getBannerDetail(bannerId),
    enabled: !!bannerId,
  });

  if (isLoading) {
    return (
      <WrapperComponent>
        <View style={styles.loader}>
          <ActivityIndicator size="large" color="#000" />
        </View>
      </WrapperComponent>
    );
  }

  if (error) {
    return (
      <WrapperComponent>
        <View style={styles.loader}>
          <Text style={{ color: 'red' }}>Failed to load banner details</Text>
        </View>
      </WrapperComponent>
    );
  }

  const banner = bannerDetail?.data || bannerDetail;

  return (
    <WrapperComponent>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <CustomHeader
          title={banner?.title || 'Banner Detail'}
          showBackArrow
          titleStyle={{ fontFamily: FontConstants.SemiBold, fontSize: moderateVerticalScale(16) }}
        />

        {/* Banner Image */}
        <View style={styles.imageWrap}>
          <Image
            source={{ uri: banner?.contentImage }}
            style={{
              width: width - 32,
              height: height * 0.25,
              borderRadius: 12,
              resizeMode: 'cover',
              alignSelf: 'center',
            }}
          />
        </View>

        {/* Content */}
        <View style={styles.content}>
          <Text style={styles.heading}>{banner?.title}</Text>
          <Text style={styles.paragraph}>{banner?.description}</Text>
          {banner?.content && <Text style={[styles.paragraph, { marginTop: 10 }]}>{banner.content}</Text>}

          {banner?.extraInfo && (
            <>
              <View style={styles.sectionTitleRow}>
                <View style={styles.sectionAccent} />
                <Text style={styles.sectionTitle}>Additional Information</Text>
              </View>
              <Text style={styles.paragraph}>{banner.extraInfo}</Text>
            </>
          )}

          {/* ✅ Read Full Article Button */}
          {banner?.link && (
            <TouchableOpacity
              onPress={() =>
                navigation.navigate('WebViewScreen', {
                  url: banner.link,
                  title: banner.title,
                })
              }
              style={styles.readMoreBtn}
            >
              <Text style={styles.readMoreText}>Read Full Article</Text>
            </TouchableOpacity>
          )}
        </View>
      </ScrollView>
    </WrapperComponent>
  );
}

const styles = StyleSheet.create({
  loader: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  scroll: { paddingBottom: 20 },
  imageWrap: { paddingHorizontal: 16, marginTop: 10 },
  content: { paddingHorizontal: 20, paddingTop: 18 },
  heading: { fontSize: 16, fontFamily: FontConstants.SemiBold, color: '#0B1B2B', marginBottom: 8 },
  paragraph: { fontSize: 13, lineHeight: 20, color: '#666', fontFamily: FontConstants.Regular, marginBottom: 12 },
  sectionTitleRow: { flexDirection: 'row', alignItems: 'center', marginTop: 8, marginBottom: 8 },
  sectionAccent: { width: 4, height: 20, backgroundColor: '#2F8BFF', borderRadius: 2, marginRight: 10 },
  sectionTitle: { fontSize: 14, fontFamily: FontConstants.SemiBold, color: '#0B1B2B' },
  readMoreBtn: {
    marginTop: 15,
    padding: 10,
    backgroundColor: '#2F8BFF',
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  readMoreText: { color: '#fff', fontFamily: FontConstants.SemiBold },
});
