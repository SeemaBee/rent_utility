import {View, StyleSheet, Animated, Pressable} from 'react-native';
import React, {useRef, useState} from 'react';
import {moderateScale} from 'react-native-size-matters';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {Fonts} from '../constants/fonts';
import COLORS from '../constants/colors';
import CommonText from './common_text';

const screenWidth = Fonts.deviceWidth;
const CONTAINER_WIDTH = screenWidth * 0.9;
const TAB_COUNT = 2;
const TAB_WIDTH = CONTAINER_WIDTH / TAB_COUNT;

type Props = {
  label1: string;
  label2: string;
  icon1: string;
  icon2: string;
  onTabChange: (selectedIndex: number) => void;
};

const SwitchCard = ({label1, label2, onTabChange, icon1, icon2}: Props) => {
  const [activeTab, setActiveTab] = useState(0);
  const slideAnim = useRef(new Animated.Value(0)).current;

  const handleToggle = (index: number) => {
    if (activeTab === index) return;

    setActiveTab(index);
    onTabChange(index);

    Animated.spring(slideAnim, {
      toValue: index * TAB_WIDTH,
      useNativeDriver: true,
      speed: 15,
      bounciness: 6,
    }).start(() => {
      onTabChange(index);
    });
  };

  return (
    <View style={styles.container}>
      <View style={styles.tabContainer}>
        <Animated.View
          pointerEvents="none"
          style={[
            styles.slider,
            {
              width: TAB_WIDTH,
              transform: [{translateX: slideAnim}],
            },
          ]}
        />
        <Pressable style={styles.tab} onPress={() => handleToggle(0)}>
          <Ionicons
            name={icon1}
            size={moderateScale(18)}
            color={activeTab === 0 ? COLORS.white : COLORS.primary}
          />
          <CommonText
            style={[styles.tabLabel, activeTab === 0 && styles.activeLabel]}>
            {label1}
          </CommonText>
        </Pressable>
        <Pressable style={styles.tab} onPress={() => handleToggle(1)}>
          <Ionicons
            name={icon2}
            size={moderateScale(18)}
            color={activeTab === 1 ? COLORS.white : COLORS.primary}
          />
          <CommonText
            style={[styles.tabLabel, activeTab === 1 && styles.activeLabel]}>
            {label2}
          </CommonText>
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginVertical: moderateScale(20),
  },
  tabContainer: {
    width: CONTAINER_WIDTH,
    height: moderateScale(50),
    backgroundColor: COLORS.white,
    borderRadius: moderateScale(15),
    borderWidth: moderateScale(1),
    borderColor: COLORS.border,
    flexDirection: 'row',
    overflow: 'hidden',
  },
  tab: {
    width: TAB_WIDTH,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },
  tabLabel: {
    marginLeft: moderateScale(6),
    fontSize: moderateScale(14),
    fontWeight: '600',
    color: COLORS.black,
  },
  activeLabel: {
    color: COLORS.white,
  },
  slider: {
    position: 'absolute',
    height: '100%',
    backgroundColor: COLORS.secondary,
    borderRadius: moderateScale(15),
    top: 0,
    left: 0,
    zIndex: -1,
  },
});

export default SwitchCard;
