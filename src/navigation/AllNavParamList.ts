export type AllNavParamList = {
  SplashScreen: undefined;
  Onboarding: undefined;
  LoginScreen: undefined;
  SignUpScreen: undefined;
  ForgotPassword: undefined;
  VerifyOTP: { from: string; email: string };
  CreatePassword: { email: string };
  Dashboard: undefined;
  // home tab
  HomeScreen: undefined;
  PaymentsScreen: undefined;

  // rooms tab
  RoomsScreen: undefined;
  FlatDetailScreen: { id: string };
  BuildingDetailScreen: undefined;

  // settings tab
  SettingsScreen: undefined;
  ProfileScreen: undefined;
  ChangePasswordScreen: undefined;

  HomeStack: undefined;
  RoomStack: undefined;
  PaymentStack: undefined;
  SettingsStack: undefined;

  // accounting tab
  AccountingStack: undefined;
  AccountingScreen: undefined;
  CategoryScreen: undefined;
};
