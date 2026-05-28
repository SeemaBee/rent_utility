import {TouchableOpacity, StyleSheet, StyleProp, ViewStyle} from 'react-native';
import React, {ReactNode} from 'react';
import COLORS from '../constants/colors';
import {moderateScale} from 'react-native-size-matters';

type CardProps = {
  children: ReactNode;
  onCardPress?: () => void;
  cardStyle?: StyleProp<ViewStyle>;
};

const Card = ({children, onCardPress, cardStyle}: CardProps) => {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={() => onCardPress && onCardPress()}
      style={[styles.container, cardStyle]}>
      {children}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    elevation: 3,
    shadowColor: COLORS.black,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 8,
    borderRadius: moderateScale(16),
    marginBottom: moderateScale(10),
  },
});

export default Card;
