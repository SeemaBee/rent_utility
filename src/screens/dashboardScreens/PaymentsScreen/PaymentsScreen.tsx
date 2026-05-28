import {View, Image, FlatList} from 'react-native';
import React, {useState} from 'react';
import {getStyles} from './PaymentsScreen.styles';
import {GradientHeader} from '../../../assets/png';
import CommonHeader from '../../../components/common_header';
import CommonText from '../../../components/common_text';
import ElectricityCard from '../../../components/electricity_card';
import RentCard from '../../../components/rent_card';
import SwitchCard from '../../../components/switch_card';

const PaymentsScreen = () => {
  const [selectedTab, setSelectedTab] = useState(0);

  const styles = getStyles();

  return (
    <View style={styles.container}>
      <Image source={GradientHeader} style={styles.gradientHeader} />
      <CommonHeader />
      <CommonText style={styles.title}>Payments & Utility Bills</CommonText>
      <SwitchCard
        onTabChange={val => setSelectedTab(val)}
        label1="Rent Payments"
        label2="Electricity Bills"
        icon1="card-outline"
        icon2="bulb-outline"
      />
      {selectedTab == 0 ? (
        <FlatList
          data={[1, 2, 3, 4, 5, 6]}
          keyExtractor={key => key.toString()}
          style={styles.tabViewContainer}
          renderItem={({item}) => {
            return (
              <RentCard
                name="John Doe"
                buildingName="Maple Heights"
                roomCount="10"
                status={
                  item % 2 === 0
                    ? 'Paid'
                    : item % 3 === 0
                    ? 'Unpaid'
                    : 'Overdue'
                }
              />
            );
          }}
        />
      ) : (
        <FlatList
          data={[1, 2, 3, 4, 5, 6]}
          keyExtractor={key => key.toString()}
          style={styles.tabViewContainer}
          renderItem={({item}) => {
            return (
              <ElectricityCard
                name="John Doe"
                buildingName="Maple Heights"
                roomCount={`${item}`}
              />
            );
          }}
        />
      )}
    </View>
  );
};

export default PaymentsScreen;
