/* eslint-disable react-native/no-inline-styles */
import React, {useState, useRef, useEffect} from 'react';
import {
  View,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Dimensions,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import COLORS from '../constants/colors';
import {moderateScale} from 'react-native-size-matters';
import CommonText from './common_text';

export interface TabItem {
  title: string;
  icon: string;
  content: React.ReactNode;
}

interface AnimatedTabViewProps {
  tabs: TabItem[];
  initialTab?: number;
  tabContainerStyle?: any;
  tabStyle?: any;
  activeTabColor?: string;
  inactiveTabColor?: string;
  activeTextColor?: string;
  inactiveTextColor?: string;
  activeIconColor?: string;
  inactiveIconColor?: string;
  indicatorColor?: string;
  animationDuration?: number;
  onTabChange?: (index: number) => void;
  marginHorizontal: number;
}

const {width: screenWidth} = Dimensions.get('window');

const TAB_HEIGHT = moderateScale(50);

export const AnimatedTabView: React.FC<AnimatedTabViewProps> = ({
  tabs,
  initialTab,
  tabContainerStyle,
  tabStyle,
  activeTabColor = COLORS.secondary,
  inactiveTabColor = COLORS.transparent,
  activeTextColor = '#FFFFFF',
  inactiveTextColor = COLORS.black,
  activeIconColor = COLORS.white,
  inactiveIconColor = COLORS.primary,
  indicatorColor = COLORS.secondary,
  animationDuration = 300,
  onTabChange,
  marginHorizontal = moderateScale(25),
}) => {
  const [activeTab, setActiveTab] = useState<number>(0);
  const slideAnim = useRef(new Animated.Value(0)).current;
  const tabIndicatorAnim = useRef(new Animated.Value(0)).current;

  const availableWidth = screenWidth - marginHorizontal * 2;

  const dynamicTabWidth = availableWidth / tabs.length;

  useEffect(() => {
    if (initialTab && initialTab !== activeTab) {
      handleTabSwitch(initialTab);
    }
  });

  const handleTabSwitch = (tabIndex: number): void => {
    if (tabIndex === -1) {
      return;
    }

    const targetValue = -screenWidth * tabIndex;
    const indicatorTargetValue = tabIndex;

    Animated.timing(slideAnim, {
      toValue: targetValue,
      duration: animationDuration,
      useNativeDriver: true,
    }).start();

    Animated.timing(tabIndicatorAnim, {
      toValue: indicatorTargetValue,
      duration: animationDuration,
      useNativeDriver: true,
    }).start();

    setActiveTab(tabIndex);
    onTabChange?.(tabIndex);
  };

  const renderTabButton = (tab: TabItem, index: number): React.JSX.Element => {
    const isActive = activeTab === index;

    return (
      <TouchableOpacity
        key={tab.title}
        style={[
          styles.tab,
          tabStyle,
          {width: dynamicTabWidth - moderateScale(1)},
          {
            backgroundColor: isActive ? activeTabColor : inactiveTabColor,
          },
        ]}
        onPress={() => handleTabSwitch(index)}
        accessibilityLabel={`Switch to ${tab.title} tab`}
        accessibilityRole="tab"
        accessibilityState={{selected: isActive}}>
        <Ionicons
          name={tab.icon}
          size={20}
          color={isActive ? activeIconColor : inactiveIconColor}
        />
        <CommonText
          style={[
            styles.tabText,
            {
              color: isActive ? activeTextColor : inactiveTextColor,
            },
          ]}>
          {tab.title}
        </CommonText>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <View style={[styles.tabContainer, tabContainerStyle]}>
        <View style={styles.tabWrapper}>
          <View style={styles.tabRow}>
            {tabs.map((tab, index) => renderTabButton(tab, index))}
          </View>
          <Animated.View
            style={[
              styles.tabIndicator,
              {
                width: dynamicTabWidth - moderateScale(10),
                backgroundColor: indicatorColor,
                transform: [
                  {
                    translateX: tabIndicatorAnim.interpolate({
                      inputRange: tabs.map((_, index) => index),
                      outputRange: tabs.map((_, index) => {
                        const baseOffset = 4;
                        if (tabs.length > 3) {
                          return baseOffset + index * dynamicTabWidth;
                        }
                        return (
                          baseOffset + index * (availableWidth / tabs.length)
                        );
                      }),
                    }),
                  },
                ],
              },
            ]}
          />
        </View>
      </View>
      {/* <View style={styles.content}>
        <View style={styles.tabContentContainer}>
          <Animated.View
            style={[
              styles.slideContainer,
              {
                width: screenWidth * tabs.length,
                transform: [{translateX: slideAnim}],
              },
            ]}>
            {tabs.map(tab => (
              <View key={tab.title} style={styles.tabContent}>
                {tab.content}
              </View>
            ))}
          </Animated.View>
        </View>
      </View> */}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  tabContainer: {
    height: TAB_HEIGHT,
    borderRadius: moderateScale(21),
    borderColor: COLORS.secondaryLight,
    backgroundColor: COLORS.white,
    marginVertical: moderateScale(10),
  },
  tabWrapper: {
    height: TAB_HEIGHT,
    borderRadius: moderateScale(21),
    borderWidth: moderateScale(1),
    borderColor: COLORS.secondaryLight,
    backgroundColor: COLORS.white,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    position: 'relative',
  },
  tabScrollView: {
    flexGrow: 0,
  },
  tabRow: {
    flexDirection: 'row',
  },
  tab: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: moderateScale(20),
    zIndex: 2,
    height: TAB_HEIGHT - moderateScale(2),
  },
  tabIndicator: {
    position: 'absolute',
    left: -2,
    borderRadius: moderateScale(20),
    margin: moderateScale(1),
    borderColor: COLORS.secondaryLight,
    height: TAB_HEIGHT - moderateScale(4),
    zIndex: 1,
  },
  tabText: {
    marginLeft: 8,
    fontSize: 16,
    fontWeight: '600',
  },
  content: {
    flex: 1,
  },
  tabContentContainer: {
    flex: 1,
    overflow: 'hidden',
  },
  slideContainer: {
    flexDirection: 'row',
    flex: 1,
  },
  tabContent: {
    width: screenWidth,
    flex: 1,
  },
  tabContentInner: {
    flex: 1,
  },
});
