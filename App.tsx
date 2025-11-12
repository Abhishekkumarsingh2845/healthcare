import React, { useEffect } from 'react';
import { StatusBar, StyleSheet, useColorScheme } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { scaleToDeviceHeight } from './src/utils/responsive';
import { color } from './src/utils/colors';
import RootStackNavigator from './src/Navigation/RootStackNavigator';
import messaging from '@react-native-firebase/messaging';
import notifee, { AndroidImportance } from '@notifee/react-native';

// ✅ Redux
import { Provider, useDispatch, useSelector } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { store, persistor } from './src/Redux/store';

// ✅ TanStack Query
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

// ✅ Toast
import Toast from 'react-native-toast-message';
import { setFcmToken } from './src/Redux/slices/authSlice';
import { requestUserPermission } from './src/utils/notifications';

const queryClient = new QueryClient();

// ✅ This is your main app logic
const AppContent = () => {
  const isDarkMode = useColorScheme() === 'dark';
  const dispatch = useDispatch();

  useEffect(() => {
    requestUserPermission();

    async function getToken() {
      try {
        const token = await messaging().getToken();
        console.log('🔥 FCM Token:', token);
        dispatch(setFcmToken(token));
      } catch (error) {
        console.error('Error getting FCM token:', error);
      }
    }
    getToken();
  }, [dispatch]);

  useEffect(() => {
    async function createChannel() {
      await notifee.createChannel({
        id: 'default',
        name: 'Default Channel',
        importance: AndroidImportance.HIGH,
      });
    }
    createChannel();
  }, []);
  const token = useSelector(state => state);
  console.log('Token in AppContent:', token);

  return (
    <SafeAreaProvider>
      <SafeAreaView
        style={[styles.container, { paddingTop: scaleToDeviceHeight(-80) }]}
      >
        <StatusBar
          barStyle={isDarkMode ? 'light-content' : 'dark-content'}
          backgroundColor={isDarkMode ? 'black' : 'white'}
          translucent
        />
        <NavigationContainer>
          <RootStackNavigator />
        </NavigationContainer>
        <Toast />
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

// ✅ Wrap the app with Provider *outside* your logic
const App = () => (
  <Provider store={store}>
    <PersistGate loading={null} persistor={persistor}>
      <QueryClientProvider client={queryClient}>
        <AppContent />
      </QueryClientProvider>
    </PersistGate>
  </Provider>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
