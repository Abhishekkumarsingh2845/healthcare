import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Dimensions,
  Image,
  ActivityIndicator,
} from 'react-native';

import BellIcon from '../../assets/images/NotificationBell.svg';
import MenuIcon from '../../assets/images/menu.svg';
import News from '../../assets/images/News.svg';
import { FontConstants } from '../../utils/fonts';
import { deviceWidth } from '../../utils/responsive';
import { moderateScale } from 'react-native-size-matters';
import WrapperComponent from '../../Component/WrapperComponent';
import { useNavigation } from '@react-navigation/native';
import { AppRoutes } from '../../Navigation/AppRoutes';
import Clock from '../../assets/images/Clock.svg';
import { useSelector } from 'react-redux';
import { RootState } from '../../Redux/store';
import { useQuery } from '@tanstack/react-query';
import { getBanner } from '../../Api/Home/home';
import RenderHTML from 'react-native-render-html';
import { getProfile } from '../../Api/Profile/updateProfile';
import messaging from '@react-native-firebase/messaging';
import notifee, { EventType } from '@notifee/react-native';

const { width } = Dimensions.get('window');

const newsData = [
  {
    id: '1',
    title: 'New Visa Requirements for Europe',
    subtitle:
      'Updated guidelines for tourist visas effective from March 2025...',
    image: News,
    time: '2 hours ago',
  },
  {
    id: '2',
    title: 'Special Discount on Student Visas',
    subtitle: 'Get 20% off on all student visa applications this month...',
    image: News,
    time: '2 hours ago',
  },
  {
    id: '3',
    title: 'New Visa Requirements for Europe',
    subtitle:
      'Updated guidelines for tourist visas effective from March 2025...',
    image: News,
    time: '2 hours ago',
  },
  {
    id: '4',
    title: 'Special Discount on Student Visas',
    subtitle: 'Get 20% off on all student visa applications this month...',
    image: News,
    time: '2 hours ago',
  },
];

const Home = () => {
  const navigation = useNavigation();
  const user = useSelector((state: RootState) => state.auth.user);

  const {
    data: bannerData,
    isLoading,
    refetch,
    isRefetching,
    error,
  } = useQuery({
    queryKey: ['banner'],
    queryFn: getBanner,
  });

  console.log('Banner Data in Home Screen::', bannerData?.pinnedBanners);

  const {
    data: profileData,
    isLoading: profileLoading,
    isError: profileIsError,
    error: profileError,
    refetch: refetchProfile,
  } = useQuery({
    queryKey: ['userProfile'], // unique key
    queryFn: getProfile, // your API function
    refetchOnFocus: true, // ✅ correct position
    refetchOnReconnect: true, // (optional) also refetch if internet reconnects
    refetchOnMount: true, // (optional) refetch when remounted
  });

  console.log('Profile Data in hOME Screen::', profileData?.user?.name);

  const combinedBanners = React.useMemo(() => {
    const pinned = bannerData?.pinnedBanners || [];
    const normal = bannerData?.normalBanners || [];

    // Ensure pinned banners appear first and no duplicates
    const all = [...pinned, ...normal].filter(
      (item, index, self) => index === self.findIndex(b => b._id === item._id),
    );

    return all;
  }, [bannerData]);

  const renderCard = ({ item }: any) => {
    const { createdAt, title, description, contentImage, _id } = item;
    const formattedDate = createdAt
      ? new Date(createdAt).toLocaleDateString('en-GB', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        })
      : '';
    return (
      <View style={styles.card}>
        <TouchableOpacity
          style={styles.cardImage}
          onPress={() =>
            navigation.navigate(AppRoutes.NewVisa, {
              bannerId: item?._id,
            })
          }
          activeOpacity={0.9}
        >
          {/* Banner Image */}
          <Image
            source={{ uri: item.contentImage }}
            style={StyleSheet.absoluteFillObject}
            resizeMode="cover"
          />

          {/* Semi-transparent dark overlay */}
          <View style={styles.darkOverlay} />

          {/* Optional Badge (Top-right) */}
          <View style={styles.badge}>
            <Clock />
            <Text style={styles.badgeText}>{formattedDate}</Text>
          </View>

          {/* Text Overlay (Bottom-left) */}
          <View style={styles.textOverlay}>
            <RenderHTML
              source={{ html: item.title.slice(0, 20) || '' }}
              baseStyle={{
                fontFamily: FontConstants.Medium,
                fontSize: moderateScale(13),
                color: '#f5f5f5',
                marginTop: 5,
              }}
            />
            {/* <Text style={styles.cardTitle}>{item.title}</Text> */}
            {/* <Text style={styles.cardSubtitle} numberOfLines={2}>
              {item.description}
            </Text> */}
            <RenderHTML
              source={{ html: item.description.slice(0, 100) || '' }}
              baseStyle={{
                fontFamily: FontConstants.Bold,
                fontSize: moderateScale(16),
                color: '#fff',
              }}
            />
          </View>
        </TouchableOpacity>
      </View>
    );
  };
  async function createChannel() {
  await notifee.createChannel({
    id: 'default',
    name: 'Default Channel',
  });
}
createChannel();

  messaging().setBackgroundMessageHandler(async remoteMessage => {
    console.log('📩 Message handled in the background:', remoteMessage);
  
    const notification = remoteMessage.data || {};
  
    // Extract data and ensure values are strings (not objects) to satisfy notifee types
    const titleRaw = notification.title ?? 'Background Title';
    const title = typeof titleRaw === 'string' ? titleRaw : JSON.stringify(titleRaw);
    const bodyRaw = notification.body ?? 'Background Body';
    const body = typeof bodyRaw === 'string' ? bodyRaw : JSON.stringify(bodyRaw);
    const image = typeof notification.imageUrl === 'string' ? notification.imageUrl : '';
    const notificationId = typeof notification.notificationId === 'string' ? notification.notificationId : '';
    const scheduleType = typeof notification.scheduleType === 'string' ? notification.scheduleType : '';
  
    // Display notification with image (if available)
    await notifee.displayNotification({
      title,
      body,
      android: {
        channelId: 'default',
        smallIcon: 'ic_launcher',
        pressAction: { id: 'default' },
        ...(image
          ? {
              // Large image style (shows banner image in expanded view)
              style: {
                type: notifee.AndroidStyle.BIGPICTURE,
                picture: image,
              },
            }
          : {}),
      },
      data: {
        notificationId,
        scheduleType,
      },
    });
  });
  return (
    <WrapperComponent>
      <View style={{ flex: 1, backgroundColor: '#fff', marginTop: 20 }}>
        {/* Header */}
        <View style={styles.header}>
          <View style={{ flexDirection: 'row', gap: 20 }}>
            <TouchableOpacity
              onPress={() => navigation.navigate(AppRoutes.Profile)}
            >
              <MenuIcon width={24} height={24} />
            </TouchableOpacity>
            <Text style={styles.headerText}>
              Welcome {profileData?.user?.name}
            </Text>
          </View>
          <TouchableOpacity
            onPress={() => navigation.navigate(AppRoutes.Notification)}
          >
            <BellIcon width={24} height={24} />
          </TouchableOpacity>
        </View>

        {/* Section Title */}
        <View style={styles.sectionRow}>
          <Text style={styles.sectionTitle}>Latest News</Text>
          {/* <TouchableOpacity>
            <Text style={styles.viewAll}>View All</Text>
          </TouchableOpacity> */}
        </View>

        {/* Banners List */}
        {isLoading ? (
          <ActivityIndicator
            size="large"
            color="#000"
            style={{ marginTop: 20 }}
          />
        ) : (
          <FlatList
            data={combinedBanners}
            keyExtractor={item => item._id}
            renderItem={renderCard}
            contentContainerStyle={{ paddingBottom: 20, paddingHorizontal: 15 }}
            showsVerticalScrollIndicator={false}
            refreshing={isRefetching || profileLoading}
            onRefresh={() => {
              refetch(); // refetch banners
              refetchProfile(); // refetch profile too
            }}
          />
        )}
      </View>
    </WrapperComponent>
  );
};

export default Home;

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 12,
  },
  headerText: {
    fontFamily: FontConstants.SemiBold,
    fontSize: 18,
    color: '#000',
  },
  sectionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    alignItems: 'center',
    marginBottom: 10,
  },
  sectionTitle: {
    fontFamily: FontConstants.SemiBold,
    fontSize: 16,
    color: '#000',
  },
  viewAll: {
    fontFamily: FontConstants.Medium,
    fontSize: 14,
    color: '#676767',
  },

  card: {
    marginBottom: 15,
    borderRadius: 12,
    overflow: 'hidden',
  },
  cardImage: {
    width: deviceWidth * 0.95,
    height: moderateScale(220),
    borderRadius: 12,
    overflow: 'hidden',
    justifyContent: 'flex-end',
  },
  darkOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.3)', // dark layer on image
  },
  badge: {
    position: 'absolute',
    top: 15,
    right: 15,
    backgroundColor: 'rgba(255,255,255,0.9)',
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 5,
    gap: 5,
  },
  badgeText: {
    fontSize: moderateScale(10),
    fontFamily: FontConstants.Medium,
    color: '#000',
  },
  textOverlay: {
    position: 'absolute',
    bottom: 15,
    left: 15,
    right: 15,
  },
  cardTitle: {
    fontFamily: FontConstants.Bold,
    fontSize: moderateScale(16),
    color: '#fff',
  },
  cardSubtitle: {
    fontFamily: FontConstants.Medium,
    fontSize: moderateScale(13),
    color: '#f5f5f5',
    marginTop: 5,
  },
});
