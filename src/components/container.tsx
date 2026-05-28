import React from "react";
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import COLORS from "../constants/colors";
import { moderateScale } from "react-native-size-matters";

type ContainerProps = {
  children: React.ReactNode;
  boxStyle?: any;
  contentStyle?: any;
};

const Container: React.FC<ContainerProps> = ({
  children,
  boxStyle,
  contentStyle,
}) => {
  const handleContainerPress = () => {
    Keyboard.dismiss();
  };

  return (
    <>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={COLORS.primaryLight}
      />
      <TouchableWithoutFeedback onPress={handleContainerPress}>
        <View style={styles.flx}>
          <KeyboardAvoidingView
            behavior={Platform.OS === "ios" ? "padding" : "height"}
            style={styles.flx}
            keyboardVerticalOffset={moderateScale(64)}
          >
            <ScrollView
              style={[styles.flx, boxStyle]}
              contentContainerStyle={[styles.contentContainer, contentStyle]}
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator={false}
            >
              {children}
            </ScrollView>
          </KeyboardAvoidingView>
        </View>
      </TouchableWithoutFeedback>
    </>
  );
};

const styles = StyleSheet.create({
  flx: {
    flex: 1,
  },
  contentContainer: {
    flexGrow: 1,
  },
});

export default Container;
