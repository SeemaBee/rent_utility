import {StyleProp, StyleSheet, View, ViewStyle} from 'react-native';
import CommonText from './common_text';
import COLORS from '../constants/colors';
import {Fonts} from '../constants/fonts';
import {moderateScale} from 'react-native-size-matters';

type Props = {
  status: 'Paid' | 'Unpaid' | 'Overdue';
  style?: StyleProp<ViewStyle>;
};

const PaymentStatusChip: React.FC<Props> = ({status, style}) => {
  const buttonBoxColor = () => {
    switch (status) {
      case 'Paid':
        return COLORS.success;
      case 'Unpaid':
        return COLORS.yellow;
      case 'Overdue':
        return COLORS.error;
      default:
        return COLORS.success;
    }
  };

  return (
    <View style={[styles.chip, {backgroundColor: buttonBoxColor()}, style]}>
      <CommonText style={styles.text}>{status}</CommonText>
    </View>
  );
};

const styles = StyleSheet.create({
  chip: {
    alignSelf: 'flex-start',
    paddingHorizontal: moderateScale(10),
    paddingVertical: moderateScale(4),
    borderRadius: moderateScale(25),
  },
  text: {
    fontFamily: Fonts.medium,
    color: COLORS.white,
    fontSize: Fonts.smallText,
  },
});

export default PaymentStatusChip;
