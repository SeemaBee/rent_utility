import {View} from 'react-native';
import React from 'react';

interface GapProps {
  dimension: number;
}

const Gap: React.FC<GapProps> = ({dimension = 0}) => {
  return <View style={{height: dimension, width: dimension}} />;
};

export default Gap;
