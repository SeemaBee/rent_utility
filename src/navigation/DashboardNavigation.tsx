import React from 'react';
import {AllNavParamList} from './AllNavParamList';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import HomeScreen from '../screens/dashboardScreens/HomeScreen/HomeScreen';
import RoomsScreen from '../screens/dashboardScreens/RoomsScreen/RoomsScreen';
import PaymentsScreen from '../screens/dashboardScreens/PaymentsScreen/PaymentsScreen';
import ProfileScreen from '../screens/dashboardScreens/ProfileScreen/ProfileScreen';
import COLORS from '../constants/colors';
import {moderateScale} from 'react-native-size-matters';
import Octicons from 'react-native-vector-icons/Octicons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import FlatDetailScreen from '../screens/dashboardScreens/FlatDetailScreen/FlatDetailScreen';
import BuildingDetailScreen from '../screens/dashboardScreens/BuildingDetailScreen/BuildingDetailScreen';
import {Fonts} from '../constants/fonts';
import SettingsScreen from '../screens/dashboardScreens/SettingsScreen/SettingsScreen';
import ChangePasswordScreen from '../screens/dashboardScreens/ChangePasswordScreen/ChangePasswordScreen';
import AccountingScreen from '../screens/dashboardScreens/AccountingScreen/AccountingScreen';
import CategoryScreen from '../screens/dashboardScreens/CategoryScreen/CategoryScreen';

const Bottom = createBottomTabNavigator<AllNavParamList>();
const Stack = createNativeStackNavigator<AllNavParamList>();

export const HomeStack = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="HomeScreen"
        component={HomeScreen}
        options={{headerShown: false}}
      />
    </Stack.Navigator>
  );
};

export const RoomStack = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="RoomsScreen"
        component={RoomsScreen}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="FlatDetailScreen"
        component={FlatDetailScreen}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="BuildingDetailScreen"
        component={BuildingDetailScreen}
        options={{headerShown: false}}
      />
    </Stack.Navigator>
  );
};

export const PaymentStack = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="PaymentsScreen"
        component={PaymentsScreen}
        options={{headerShown: false}}
      />
    </Stack.Navigator>
  );
};

export const SettingsStack = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="SettingsScreen"
        component={SettingsScreen}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="ProfileScreen"
        component={ProfileScreen}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="ChangePasswordScreen"
        component={ChangePasswordScreen}
        options={{headerShown: false}}
      />
    </Stack.Navigator>
  );
};

export const AccountingStack = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="AccountingScreen"
        component={AccountingScreen}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="CategoryScreen"
        component={CategoryScreen}
        options={{headerShown: false}}
      />
    </Stack.Navigator>
  );
};

export default () => {
  return (
    <Bottom.Navigator
      screenOptions={{
        headerShown: false,
        tabBarHideOnKeyboard: true,
        tabBarActiveTintColor: COLORS.secondaryLight,
        tabBarInactiveTintColor: COLORS.white,
        tabBarLabelPosition: 'below-icon',

        tabBarLabelStyle: {
          fontFamily: Fonts.medium,
          fontSize: Fonts.miniText,
        },
        tabBarStyle: {
          position: 'absolute',
          overflow: 'hidden',
          backgroundColor: COLORS.secondary,
          height: moderateScale(80),
          borderTopLeftRadius: moderateScale(20),
          borderTopRightRadius: moderateScale(20),
          borderColor: COLORS.secondary,
          paddingTop: moderateScale(14),
          paddingBottom: 0,
        },
      }}>
      <Bottom.Screen
        name="HomeStack"
        component={HomeStack}
        options={{
          title: 'Home',
          tabBarIcon: ({focused}) => {
            return (
              <Octicons
                name={'home'}
                size={moderateScale(24)}
                color={focused ? COLORS.secondaryLight : COLORS.white}
              />
            );
          },
        }}
      />
      <Bottom.Screen
        name="RoomStack"
        component={RoomStack}
        options={{
          title: 'Rooms',
          tabBarIcon: ({focused}) => {
            return (
              <MaterialIcons
                name="bed"
                size={moderateScale(24)}
                color={focused ? COLORS.secondaryLight : COLORS.white}
              />
            );
          },
        }}
      />
      <Bottom.Screen
        name="PaymentStack"
        component={PaymentStack}
        options={{
          title: 'Payments',
          tabBarIcon: ({focused}) => {
            return (
              <MaterialIcons
                name="credit-card"
                size={moderateScale(24)}
                color={focused ? COLORS.secondaryLight : COLORS.white}
              />
            );
          },
        }}
      />
      <Bottom.Screen
        name="SettingsStack"
        component={SettingsStack}
        options={{
          title: 'Settings',
          tabBarIcon: ({focused}) => {
            return (
              <Ionicons
                name="settings-outline"
                size={moderateScale(24)}
                color={focused ? COLORS.secondaryLight : COLORS.white}
              />
            );
          },
        }}
      />
      <Bottom.Screen
        name="AccountingStack"
        component={AccountingStack}
        options={{
          title: 'Accounting',
          tabBarIcon: ({focused}) => {
            return (
              <MaterialIcons
                name="account-balance-wallet"
                size={moderateScale(24)}
                color={focused ? COLORS.secondaryLight : COLORS.white}
              />
            );
          },
        }}
      />
    </Bottom.Navigator>
  );
};
