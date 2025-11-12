import { AppRegistry } from 'react-native';
import App from './App';
import { name as appName } from './app.json';
import messaging from '@react-native-firebase/messaging';
import notifee, { EventType } from '@notifee/react-native';
import Toast from 'react-native-toast-message';

async function createChannel() {
  await notifee.createChannel({
    id: 'default',
    name: 'Default Channel',
  });
}
createChannel();

// messaging().setBackgroundMessageHandler(async remoteMessage => {
//   console.log('📩 Message handled in the background:', remoteMessage);

//   // Extract from both notification and data objects
//   const notification = remoteMessage.data || {};
//   const notif = remoteMessage.notification || {};

//   // Combine possible values
//   const title = notification.title || notif.title || 'Background Title';
//   const body = notification.body || notif.body || 'Background Body';
//   const image =
//     notification.image ||
//     notification.imageUrl ||
//     notif.image ||
//     notif.imageUrl ||
//     '';
//   const notificationId =
//     notification.notificationId || notif.notificationId || '';
//   const scheduleType = notification.scheduleType || notif.scheduleType || '';

//   // Display the notification (with image if present)
//   await notifee.displayNotification({
//     title,
//     body,
//     android: {
//       channelId: 'default',
//       smallIcon: 'ic_launcher',
//       pressAction: { id: 'default' },
//       ...(image
//         ? {
//             style: {
//               type: notifee.AndroidStyle.BIGPICTURE,
//               picture: image,
//             },
//           }
//         : {}),
//     },
//     data: {
//       notificationId,
//       scheduleType,
//     },
//   });
// });

messaging().setBackgroundMessageHandler(async remoteMessage => {
  console.log('📩 Message handled in the background:', remoteMessage);

  const notification = remoteMessage.data || {};

  const title = notification.title || 'Background Title';
  const body = notification.body || 'Background Body';
  const image =
    notification.image ||
    notification.imageUrl ||
    (remoteMessage.notification?.android?.imageUrl ?? '');
  const notificationId = notification.notificationId || '';
  const scheduleType = notification.scheduleType || '';

  // Create a channel (required for Android)
  const channelId = await notifee.createChannel({
    id: 'default',
    name: 'Default Channel',
  });

  // Display the notification
  await notifee.displayNotification({
    title,
    body,
    android: {
      channelId,
      smallIcon: 'ic_launcher', // ✅ must exist in android/app/src/main/res/mipmap-*/ic_launcher.png
      pressAction: { id: 'default' },
      ...(image
        ? {
            style: {
              type: AndroidStyle.BIGPICTURE, // ✅ correct style type
              picture: image, // ✅ must be a direct HTTPS URL
            },
              largeIcon: image, // ✅ show image as icon too
          }
        : {}),
    },
    data: {
      notificationId,
      scheduleType,
    },
  });
});
notifee.onBackgroundEvent(async ({ type, detail }) => {
  console.log('🌓 Background event:', type, detail);
  if (type === EventType.ACTION_PRESS) {
    console.log('User pressed a notification action in background!');
  }
});

messaging().onMessage(async remoteMessage => {
  console.log('📢 Message received in foreground:', remoteMessage);
  Toast.show({
    type: 'info',
    text1: remoteMessage.notification?.title || 'Notification',
    text2: remoteMessage.notification?.body || '',
    position: 'top',
  });
});

messaging().onNotificationOpenedApp(remoteMessage => {
  console.log(
    '📬 App opened from background by notification:',
    remoteMessage.notification,
  );
});

messaging()
  .getInitialNotification()
  .then(remoteMessage => {
    if (remoteMessage) {
      console.log(
        '🚀 App opened from quit state by notification:',
        remoteMessage.notification,
      );
    }
  });

AppRegistry.registerComponent(appName, () => App);
