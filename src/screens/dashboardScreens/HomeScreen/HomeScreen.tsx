import {View, Image} from 'react-native';
import React from 'react';
import {getStyles} from './HomeScreen.styles';
import CommonHeader from '../../../components/common_header';
import {GradientHeader} from '../../../assets/png';
import Container from '../../../components/container';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {moderateScale} from 'react-native-size-matters';
import COLORS from '../../../constants/colors';
import CommonText from '../../../components/common_text';

export default function HomeScreen() {
  const styles = getStyles();
  return (
    <View style={styles.container}>
      <Image source={GradientHeader} style={styles.gradientHeader} />
      <CommonHeader />
      <Container contentStyle={styles.subContainer}>
        <OverDuePaymentsCard />
      </Container>
    </View>
  );
}

const OverDuePaymentsCard: React.FC = () => {
  const styles = getStyles();
  return (
    <View style={styles.defaultCard}>
      <View style={styles.titleBox}>
        <MaterialCommunityIcons
          name="credit-card-clock-outline"
          size={moderateScale(20)}
          color={COLORS.secondary}
        />
        <CommonText style={styles.titleText}>Overdue Payments</CommonText>
      </View>
      <View style={styles.contentBox}>
        <CommonText>Unit</CommonText>
        <CommonText>3</CommonText>
      </View>
      <View style={styles.divider} />
      <View style={styles.contentBox}>
        <CommonText>Amount</CommonText>
        <CommonText>$200</CommonText>
      </View>
      <View style={styles.divider} />
      <View style={styles.contentBox}>
        <CommonText>Due Date</CommonText>
        <CommonText>15-4-2025</CommonText>
      </View>
    </View>
  );
};
