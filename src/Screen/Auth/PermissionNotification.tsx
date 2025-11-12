import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import CustomHeader from '../../Custom/CustomHeader';
import WrapperComponent from '../../Component/WrapperComponent';
import { FontConstants } from '../../utils/fonts';
import { color } from '../../utils/colors';
import { moderateScale, verticalScale } from 'react-native-size-matters';

// ✅ Replace these imports with your actual SVG icons
import NotificationIcon from '../../assets/images/BellIcon.svg';
import CheckIcon from '../../assets/images/NotificationRight.svg';
import ReminderIcon from '../../assets/images/NotificationClock.svg';
import MessageIcon from '../../assets/images/NotificationMsg.svg';
import PrivacyIcon from '../../assets/images/privacy.svg';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { AppRoutes } from '../../Navigation/AppRoutes';

const PermissionNotification = () => {
  const navigation = useNavigation();
  return (
    <WrapperComponent>
      <View style={styles.container}>
        {/* Header */}
        <CustomHeader
          title="Notifications"
          titleStyle={{
            fontFamily: FontConstants.SemiBold,
            fontSize: moderateScale(24),
          }}
        />

        <ScrollView
          contentContainerStyle={{ justifyContent: 'center' }}
          showsVerticalScrollIndicator={false}
        >
          {/* Main Icon */}
          <View style={styles.iconContainer}>
            <NotificationIcon width={80} height={80} />
          </View>

          {/* Title + Subtitle */}
          <Text style={styles.mainTitle}>Stay Updated</Text>
          <Text style={styles.subtitle}>
            Get instant notifications about your visa application status,
            important updates, and deadline reminders.
          </Text>

          {/* Features */}
          <View style={styles.featureContainer}>
            <View style={styles.featureRow}>
              <CheckIcon width={22} height={22} />
              <Text style={styles.featureText}>
                Real-time Status Updates {'\n'}
                <Text style={styles.featureSubText}>
                  Know immediately when your application status changes
                </Text>
              </Text>
            </View>

            <View style={styles.featureRow}>
              <ReminderIcon width={22} height={22} />
              <Text style={styles.featureText}>
                Important Reminders {'\n'}
                <Text style={styles.featureSubText}>
                  Never miss deadlines or required document submissions
                </Text>
              </Text>
            </View>

            <View style={styles.featureRow}>
              <MessageIcon width={22} height={22} />
              <Text style={styles.featureText}>
                Expert Communication {'\n'}
                <Text style={styles.featureSubText}>
                  Receive messages from your assigned visa expert
                </Text>
              </Text>
            </View>
          </View>

          {/* Buttons */}
          <TouchableOpacity
            style={styles.enableBtn}
            onPress={() =>
              navigation.navigate('MainTabs', { screen: AppRoutes.Home })
            }
          >
            <Text style={styles.enableText}>Enable Notifications</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.skipBtn}>
            <Text style={styles.skipText}>Skip for Now</Text>
          </TouchableOpacity>

          {/* Privacy Note */}
          <LinearGradient
            colors={['#FFCCCC', '#f4f67fff']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.privacyContainer}
          >
            <PrivacyIcon width={44} height={44} />
            <Text style={styles.privacyText}>
              We respect your privacy. You can change notification preferences
              anytime in settings. We only send relevant updates about your visa
              application.
            </Text>
          </LinearGradient>
        </ScrollView>
      </View>
    </WrapperComponent>
  );
};

export default PermissionNotification;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: color.white,
    padding: 15,
  },
  iconContainer: {
    alignItems: 'center',
    marginVertical: verticalScale(10),
  },
  mainTitle: {
    fontFamily: FontConstants.SemiBold,
    fontSize: moderateScale(22),
    color: color.normalBlack,
    textAlign: 'center',
    marginBottom: verticalScale(10),
  },
  subtitle: {
    fontFamily: FontConstants.Regular,
    fontSize: moderateScale(14),
    color: color.gray,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: verticalScale(25),
    paddingHorizontal: 10,
  },
  featureContainer: {
    marginBottom: verticalScale(30),
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: verticalScale(20),
  },
  featureText: {
    fontFamily: FontConstants.Medium,
    fontSize: moderateScale(15),
    color: color.normalBlack,
    marginLeft: 12,
    lineHeight: 22,
  },
  featureSubText: {
    fontFamily: FontConstants.Regular,
    fontSize: moderateScale(13),
    color: color.gray,
  },
  enableBtn: {
    backgroundColor: color.buttonColor,
    borderRadius: 12,
    paddingVertical: 15,
    alignItems: 'center',
    marginBottom: verticalScale(15),
  },
  enableText: {
    fontFamily: FontConstants.SemiBold,
    fontSize: moderateScale(16),
    color: color.white,
  },
  skipBtn: {
    borderWidth: 1,
    borderColor: color.normalBlack,
    borderRadius: 12,
    paddingVertical: 15,
    alignItems: 'center',
    marginBottom: verticalScale(25),
  },
  skipText: {
    fontFamily: FontConstants.Medium,
    fontSize: moderateScale(16),
    color: color.normalBlack,
  },
  privacyContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#FDFE80',
    borderRadius: 12,
    padding: 15,
    marginBottom: verticalScale(20),
  },
  privacyText: {
    fontFamily: FontConstants.Regular,
    fontSize: moderateScale(12),
    color: color.normalBlack,
    marginLeft: 10,
    lineHeight: 18,
    flex: 1,
  },
});
