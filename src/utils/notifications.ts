import messaging from '@react-native-firebase/messaging';
import { PermissionsAndroid, Platform } from 'react-native';

/**
 * Request push notification permissions (iOS + Android 13+)
 */
export const requestUserPermission = async (): Promise<void> => {
  try {
    // iOS + Android 13 FCM Permission
    const authStatus = await messaging().requestPermission();
    const enabled =
      authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
      authStatus === messaging.AuthorizationStatus.PROVISIONAL;

    console.log('FCM permission status:', authStatus, 'enabled:', enabled);

    // Android 13 (API 33+) manual POST_NOTIFICATIONS permission
    if (Platform.OS === 'android' && Platform.Version >= 33) {
      const androidPermission = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS
      );

      console.log('Android POST_NOTIFICATIONS permission:', androidPermission);
    }

    if (!enabled) {
      console.log('User declined push notification permissions.');
    }

  } catch (error) {
    console.error('requestUserPermission error:', error);
  }
};
