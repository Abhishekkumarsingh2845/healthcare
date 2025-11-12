import {
  StyleSheet,
  Text,
  View,
  Image,
  Switch,
  TouchableOpacity,
  ScrollView,
  RefreshControl,
} from 'react-native';
import React, { useEffect, useState } from 'react';

import RightArrow from '../../assets/images/rightArrow.svg';
import Profile from '../../assets/images/Profile.svg';
import Terms from '../../assets/images/About.svg';
import Logout from '../../assets/images/Logout.svg';
import About from '../../assets/images/Helpo.svg';
import Privacy from '../../assets/images/PrivacyPolicy.svg';
import { FontConstants } from '../../utils/fonts';
import { color } from '../../utils/colors';
import NotificationIcon from '../../assets/images/Notification.svg';
import WrapperComponent from '../../Component/WrapperComponent';
import CustomHeader from '../../Custom/CustomHeader';
import { moderateScale } from 'react-native-size-matters';
import { useNavigation, NavigationProp } from '@react-navigation/native';
import { AppRoutes } from '../../Navigation/AppRoutes';
import AlertBox from '../../Custom/AlertBox';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { getUser } from '../../Api/Auth/auth';
import { useDispatch } from 'react-redux';
import { clearCredentials } from '../../Redux/slices/authSlice';
import { getProfile } from '../../Api/Profile/updateProfile';
import { statusNotification } from '../../Api/Notification/notify';
import {
  scaleToDeviceHeight,
  scaleToDeviceWidth,
} from '../../utils/responsive';
// import { RefreshControl } from 'react-native/types_generated/index';

// 👈 apne colors file se
// 👈 apne fonts file se

const Account = () => {
  const dispatch = useDispatch();
  const [isEnabled, setIsEnabled] = useState(true);

  const navigation =
    useNavigation<NavigationProp<Record<string, object | undefined>>>();
  const [logoutVisible, setLogoutVisible] = useState(false);
  const queryClient = useQueryClient();

  const {
    data: userData,
    isLoading: userLoading,
    error: userError,
  } = useQuery({
    queryKey: ['userData'],
    queryFn: getUser,
  });
  console.log('Prpfile data in Account screen::', userData);

  const handleLogout = async () => {
    setLogoutVisible(false);
    navigation.navigate(AppRoutes.Welcome);
    dispatch(clearCredentials());
  };

  const {
    data: profileData,
    isLoading: profileLoading,
    isError: profileIsError,
    error: profileError,
    isFetching,
    refetch: refetchProfile,
  } = useQuery({
    queryKey: ['userProfile'], // unique key
    queryFn: getProfile, // your API function
  });
  console.log('Profile Data fetched ::', profileData);

  useEffect(() => {
    if (!profileData?.user) return; // Wait for user data

    if (profileData.user.isNotificationEnabled === undefined) {
      // ✅ If user has no status, default to true and update backend
      setIsEnabled(true);
      updateNotificationStatus({ isNotificationEnabled: true });
    } else {
      setIsEnabled(profileData.user.isNotificationEnabled);
    }
  }, [profileData?.user]);
  console.log('User Data:', profileData);
  console.log(
    'Notification Enabled:',
    profileData?.user?.isNotificationEnabled,
  );
  const { mutate: updateNotificationStatus, isPending } = useMutation({
    mutationFn: statusNotification,
    onSuccess: response => {
      console.log('Notification status updated!', response);
    },

    onError: err => {
      console.log('Error updating notification:', err);
    },
  });
  const handleToggleNotification = () => {
    const newStatus = !isEnabled;
    setIsEnabled(newStatus);

    updateNotificationStatus({
      isNotificationEnabled: newStatus,
    });
  };

  console.log('Profile profileData ::', profileData?.user?.profile);
  console.log('Profile Data in Account Screen::', profileData?.user?.name);
  console.log('image in the  getprofile data', profileData?.user?.profileImage);
  return (
    <WrapperComponent>
      <ScrollView
        refreshControl={
          <RefreshControl refreshing={isFetching} onRefresh={refetchProfile} />
        }
      >
        <View style={styles.container}>
          {/* Header */}
          <CustomHeader
            title="Account"
            showBackArrow
            titleStyle={{
              fontFamily: FontConstants.SemiBold,
              fontSize: moderateScale(16),
            }}
          />

          {/* Profile Section */}
          <View style={styles.profileContainer}>
            <Image
              source={
                profileData?.user?.profile
                  ? { uri: profileData?.user?.profile }
                  : require('../../assets/images/Pro.png')
              }
              style={styles.profileImage}
            />

            <View style={{ marginLeft: 12 }}>
              <Text style={styles.profileName}>
                {profileData?.user?.name || 'Testing'}
              </Text>
              <Text style={styles.profileEmail}>
                {profileData?.user?.email || 'testing@gmail.com'}
              </Text>
            </View>
          </View>

          {/* Notification Row */}
          <View style={styles.row}>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <NotificationIcon />
              <Text style={styles.rowText}>Push Notifications</Text>
            </View>

            {/* <Switch
              value={isEnabled}
              onValueChange={handleToggleNotification}
              trackColor={{ false: '#E5E7EB', true: color.primary }}
              thumbColor={'#fff'}
            /> */}
            <Switch
              value={profileLoading ? true : isEnabled}
              onValueChange={handleToggleNotification}
              trackColor={{ false: '#E5E7EB', true: color.primary }}
              thumbColor={'#fff'}
            />
          </View>

          {/* Section Title */}
          <Text style={styles.sectionTitle}>About</Text>

          {/* Terms & Condition */}
          <TouchableOpacity
            style={styles.row}
            onPress={() => navigation.navigate(AppRoutes.Terms)}
          >
            <View style={styles.leftContainer}>
              <Terms width={40} height={40} />
              <Text style={styles.rowText}>Terms & Condition</Text>
            </View>
            <RightArrow width={16} height={16} />
          </TouchableOpacity>

          {/* Privacy & Policy */}
          <TouchableOpacity
            style={styles.row}
            onPress={() => navigation.navigate(AppRoutes.Privacy)}
          >
            <View style={styles.leftContainer}>
              <Privacy width={40} height={40} />
              <Text style={styles.rowText}>Privacy & Policy</Text>
            </View>
            <RightArrow width={16} height={16} />
          </TouchableOpacity>

          {/* About Evisa */}
          <TouchableOpacity
            style={styles.row}
            onPress={() => navigation.navigate(AppRoutes.About)}
          >
            <View style={styles.leftContainer}>
              <About width={40} height={40} />
              <Text style={styles.rowText}>About Evisa</Text>
            </View>
            <RightArrow width={16} height={16} />
          </TouchableOpacity>

          {/* Logout */}
          <TouchableOpacity
            style={[styles.row, { marginTop: 15 }]}
            onPress={() => setLogoutVisible(true)} // 👈 ye add karo
          >
            <View style={styles.leftContainer}>
              <Logout width={40} height={40} />
              <Text style={[styles.rowText, { color: 'red' }]}>Logout</Text>
            </View>
            <RightArrow width={16} height={16} />
          </TouchableOpacity>
        </View>
        <AlertBox
          visible={logoutVisible}
          title="Logout"
          message="Are you sure you want to logout?"
          title2="Logout"
          onCancel={() => setLogoutVisible(false)}
          onConfirm={() => {
            handleLogout();
          }}
        />
      </ScrollView>
    </WrapperComponent>
  );
};

export default Account;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  headerTitle: {
    fontFamily: FontConstants.SemiBold,
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 20,
    color: color.normalBlack,
  },
  profileContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 30,
  },
  profileName: {
    fontSize: moderateScale(18),
    fontFamily: FontConstants.Medium,
    color: color.normalBlack,
  },
  profileEmail: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 2,
  },
  sectionTitle: {
    fontSize: 14,
    fontFamily: FontConstants.Medium,
    color: '#9CA3AF',
    marginVertical: 10,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    borderBottomWidth: 0.5,
    borderBottomColor: '#E5E7EB',
  },
  leftContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rowText: {
    marginLeft: 10,
    fontSize: moderateScale(16),
    fontFamily: FontConstants.Medium,
    color: color.normalBlack,
  },
  profileImage: {
    width: scaleToDeviceHeight(80),
    height: scaleToDeviceWidth(80),
    borderRadius: scaleToDeviceWidth(50),
    resizeMode: 'cover',
  },
});
