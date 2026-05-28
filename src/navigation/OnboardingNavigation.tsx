import {createNativeStackNavigator} from '@react-navigation/native-stack';
import React from 'react';
import {AllNavParamList} from './AllNavParamList';
import LoginScreen from '../screens/authenticationScreens/LoginScreen/LoginScreen';
import SignUpScreen from '../screens/authenticationScreens/SignUpScreen/SignUpScreen';
import ForgotPassword from '../screens/authenticationScreens/ForgotPassword/ForgotPassword';
import CreatePassword from '../screens/authenticationScreens/CreatePassword/CreatePassword';
import VerifyOTPScreen from '../screens/authenticationScreens/VerifyOTPScreen/VerifyOTPScreen';

const Stack = createNativeStackNavigator<AllNavParamList>();

export default () => {
  return (
    <Stack.Navigator initialRouteName={'LoginScreen'}>
      <Stack.Screen
        name="LoginScreen"
        component={LoginScreen}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="SignUpScreen"
        component={SignUpScreen}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="ForgotPassword"
        component={ForgotPassword}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="VerifyOTP"
        component={VerifyOTPScreen}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="CreatePassword"
        component={CreatePassword}
        options={{headerShown: false}}
      />
    </Stack.Navigator>
  );
};
