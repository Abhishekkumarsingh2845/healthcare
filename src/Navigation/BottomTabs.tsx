import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import HomeIcon from '../assets/images/HomeInactive.svg';
import ApplicationIcon from '../assets/images/ApplicationInactve.svg';
import ActiveHome from '../assets/images/Home.svg';
import ActiveApplication from '../assets/images/ApplicationActive.svg';

import PlusIcon from '../assets/images/PlusIcon.svg';
import ActiveUser from '../assets/images/UserActive.svg';
import DocumentIcon from '../assets/images/Document.svg';
import AccountIcon from '../assets/images/User.svg';
import ActiveDocumet from '../assets/images/DocumentsActive.svg';

import { color } from '../utils/colors';
import { FontConstants } from '../utils/fonts';
import Home from '../Screen/Home/Home';
import Application from '../Screen/Application/Application';
import Document from '../Screen/Documents/Document';
import Account from '../Screen/Account/Account';
import { AppRoutes } from './AppRoutes';

import { useNavigation } from '@react-navigation/native';
import CreateApplication from '../Screen/Application/CreateApplication';

const Tab = createBottomTabNavigator();
const ICON_SIZE = 24;

const BottomTabs = () => {
  const navigation = useNavigation<any>();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: true,
        tabBarActiveTintColor: color.normalBlack,
        tabBarInactiveTintColor: '#9CA3AF',
        tabBarLabelPosition: 'below-icon',
        tabBarLabelStyle: {
          fontSize: 10,
          fontFamily: FontConstants.Regular,
          flexWrap: 'wrap',
          textAlign: 'center',
        },
        tabBarStyle: {
          height: 90,
          paddingBottom: 6,
          paddingTop: 4,
        },
        tabBarIcon: ({ focused }) => {
          switch (route.name) {
            case AppRoutes.Home:
              return focused ? (
                <ActiveHome width={ICON_SIZE} height={ICON_SIZE} />
              ) : (
                <HomeIcon
                  width={ICON_SIZE}
                  height={ICON_SIZE}
                  stroke="#9CA3AF"
                  fill="none"
                />
              );

            case AppRoutes.Application:
              return focused ? (
                <ActiveApplication width={ICON_SIZE} height={ICON_SIZE} />
              ) : (
                <ApplicationIcon
                  width={ICON_SIZE}
                  height={ICON_SIZE}
                  stroke="#9CA3AF"
                  fill="none"
                />
              );

            case 'Plus': // fake tab
              return <PlusIcon width={35} height={35} />;

            case AppRoutes.Document:
              return focused ? (
                <ActiveDocumet width={ICON_SIZE} height={ICON_SIZE} />
              ) : (
                <DocumentIcon
                  width={ICON_SIZE}
                  height={ICON_SIZE}
                  stroke="#9CA3AF"
                  fill="none"
                />
              );

            case AppRoutes.Account:
              return focused ? (
                <ActiveUser width={ICON_SIZE} height={ICON_SIZE} />
              ) : (
                <AccountIcon
                  width={ICON_SIZE}
                  height={ICON_SIZE}
                  stroke="#9CA3AF"
                  fill="none"
                />
              );
            case AppRoutes.CreateApplication:
              return <PlusIcon width={ICON_SIZE} height={ICON_SIZE} />;

            default:
              return null;
          }
        },
      })}
    >
      <Tab.Screen name={AppRoutes.Home} component={Home} />
      <Tab.Screen name={AppRoutes.Application} component={Application} />

      {/* Center Plus Button */}
      <Tab.Screen
        name={AppRoutes.CreateApplication}
        component={CreateApplication}
        options={{
          tabBarLabel: () => null, // 👈 Label hide only for plus
          tabBarIcon: () => (
            <View style={{ marginBottom: -15 }}>
              <PlusIcon width={72} height={72} />
            </View>
          ), // bada icon
        }}
      />

      <Tab.Screen name={AppRoutes.Document} component={Document} />
      <Tab.Screen name={AppRoutes.Account} component={Account} />
    </Tab.Navigator>
  );
};

export default BottomTabs;
