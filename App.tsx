import React from 'react';
import { StatusBar, StyleSheet, useColorScheme } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { scaleToDeviceHeight } from './src/utils/responsive';
import { color } from './src/utils/colors';
import RootStackNavigator from './src/Navigation/RootStackNavigator';

// ✅ Redux imports
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { store, persistor } from './src/Redux/store'

// ✅ TanStack Query imports
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

// ✅ Toast import
import Toast from 'react-native-toast-message';

// Create Query Client
const queryClient = new QueryClient();

const App = () => {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <QueryClientProvider client={queryClient}>
          <SafeAreaProvider>
            <SafeAreaView style={[styles.container, { paddingTop: scaleToDeviceHeight(-80) }]}>
              <StatusBar
                barStyle={isDarkMode ? 'light-content' : 'dark-content'}
                backgroundColor={isDarkMode ? 'black' : 'white'}
                translucent
              />
              <NavigationContainer>
                <RootStackNavigator />
              </NavigationContainer>
              {/* ✅ Toast Component */}
              <Toast />
            </SafeAreaView>
          </SafeAreaProvider>
        </QueryClientProvider>
      </PersistGate>
    </Provider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
