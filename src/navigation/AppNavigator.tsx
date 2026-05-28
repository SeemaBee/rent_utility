import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {AllNavParamList} from './AllNavParamList';
import SplashScreen from '../screens/SplashScreen/SplashScreen';
import OnboardingNavigation from './OnboardingNavigation';
import DashboardNavigation from './DashboardNavigation';

const Stack = createNativeStackNavigator<AllNavParamList>();

const AppNavigator = () => {
  return (
    <Stack.Navigator initialRouteName="SplashScreen">
      <Stack.Screen
        name="SplashScreen"
        component={SplashScreen}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="Onboarding"
        component={OnboardingNavigation}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="Dashboard"
        component={DashboardNavigation}
        options={{headerShown: false}}
      />
    </Stack.Navigator>
  );
};

export default AppNavigator;
