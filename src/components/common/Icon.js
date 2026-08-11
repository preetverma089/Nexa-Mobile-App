import React from 'react';
import Feather from 'react-native-vector-icons/Feather';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

const families = {
  Feather,
  Ionicons,
  MaterialCommunityIcons,
};

export default function Icon({ name, family = 'Feather', size = 22, color = '#17181C', style }) {
  const IconComponent = families[family] || Feather;
  return <IconComponent name={name} size={size} color={color} style={style} />;
}
