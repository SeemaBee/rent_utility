import { NavigationContainer } from "@react-navigation/native";
import React from "react";
import { Provider } from "react-redux";
import { store } from "./store";
import AppNavigator from "./navigation/AppNavigator";
import { enableScreens } from "react-native-screens";
import { SafeAreaProvider } from "react-native-safe-area-context";
import SafeScreen from "./components/safe_screen";
import Toast from "react-native-toast-message";

export const profilePic =
  "https://pyxis.nymag.com/v1/imgs/843/519/c94987157876623c19cfbc55c9443cf581-john-wick.rhorizontal.w700.jpg";

enableScreens();
const App = () => {
  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <SafeScreen>
          <NavigationContainer>
            <AppNavigator />
            <Toast position="bottom" />
          </NavigationContainer>
        </SafeScreen>
      </SafeAreaProvider>
    </Provider>
  );
};

export default App;
