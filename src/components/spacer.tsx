import {View} from 'react-native';
import React from 'react';

interface SpacerProps {
  flex: number;
}

export default function Spacer({flex = 1}: SpacerProps) {
  return <View style={{flex: flex}} />;
}
