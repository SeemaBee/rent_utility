import React, {useEffect, useRef} from 'react';
import {TouchableWithoutFeedback, Animated, StyleSheet} from 'react-native';
import {moderateScale} from 'react-native-size-matters';
import Icon from 'react-native-vector-icons/Feather';
import COLORS from '../constants/colors';

interface CheckboxProps {
  checked: boolean;
  onToggle: () => void;
  size?: number;
  color?: string;
  backgroundColor?: string;
}

const Checkbox: React.FC<CheckboxProps> = ({
  checked,
  onToggle,
  size = moderateScale(20),
  color = '#fff',
  backgroundColor = COLORS.primary,
}) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const checkmarkOpacity = useRef(new Animated.Value(checked ? 1 : 0)).current;

  useEffect(() => {
    // scale animation on toggle
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.8,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();

    // fade in/out checkmark
    Animated.timing(checkmarkOpacity, {
      toValue: checked ? 1 : 0,
      duration: 150,
      useNativeDriver: true,
    }).start();
  }, [checked, checkmarkOpacity, scaleAnim]);

  return (
    <TouchableWithoutFeedback onPress={onToggle}>
      <Animated.View
        style={[
          styles.checkbox,
          {
            width: size,
            height: size,
            borderRadius: size / 5,
            borderColor: checked ? COLORS.primary : COLORS.grey,
            backgroundColor: checked ? backgroundColor : COLORS.transparent,
            transform: [{scale: scaleAnim}],
          },
        ]}>
        <Animated.View style={{opacity: checkmarkOpacity}}>
          <Icon name="check" size={moderateScale(15)} color={color} />
        </Animated.View>
      </Animated.View>
    </TouchableWithoutFeedback>
  );
};

const styles = StyleSheet.create({
  checkbox: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: StyleSheet.hairlineWidth,
    marginRight: moderateScale(10),
  },
});

export default Checkbox;
