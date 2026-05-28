import {Alert, StyleSheet, TouchableOpacity, View} from 'react-native';
import {moderateScale} from 'react-native-size-matters';
import Entypo from 'react-native-vector-icons/Entypo';
import Ionicons from 'react-native-vector-icons/Ionicons';
import CommonText from './common_text';
import COLORS from '../constants/colors';
import {useState} from 'react';

type BlockProps = {
  text: string;
  iconName: string;
  value: string;
};

const Block = ({text, iconName, value}: BlockProps) => (
  <TouchableOpacity
    onPress={() => Alert.alert(`You clicked ${value}`)}
    style={styles.optionWrapper}>
    <Ionicons name={iconName} size={20} color={COLORS.black} />
    <CommonText style={styles.optionText}>{text}</CommonText>
  </TouchableOpacity>
);

const SimpleMenu = () => {
  const [showMenu, setShowMenu] = useState(false);

  return (
    <View>
      <TouchableOpacity onPress={() => setShowMenu(!showMenu)}>
        <Entypo
          name="dots-three-horizontal"
          size={24}
          color={COLORS.placeholderText}
        />
      </TouchableOpacity>
      {showMenu ? (
        <View style={styles.menuBox}>
          <Block
            text="View Details"
            iconName="eye-outline"
            value="View Details"
          />
          <View style={styles.divider} />
          <Block
            text="Generate Slip"
            iconName="document-text-outline"
            value="Generate Slip"
          />
        </View>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    zIndex: 999,
    elevation: 10,
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  menuBox: {
    position: 'absolute',
    right: 0,
    top: 30,
    zIndex: 99,
    width: moderateScale(150),
    backgroundColor: COLORS.white,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: COLORS.grey,
    borderRadius: moderateScale(5),
  },
  optionWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
  },
  optionText: {
    marginLeft: 10,
    color: COLORS.black,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: '#7F8487',
    marginVertical: 4,
  },
});

export default SimpleMenu;
