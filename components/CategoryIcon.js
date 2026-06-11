import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';

export default function CategoryIcon({ icon, size = 26, boxSize = 52 }) {
  const IconLib = icon.lib === 'Ionicons' ? Ionicons : MaterialIcons;
  return (
    <View style={[styles.box, { width: boxSize, height: boxSize, backgroundColor: icon.bg }]}>
      <IconLib name={icon.name} size={size} color={icon.color} />
    </View>
  );
}
const styles = StyleSheet.create({
  box: {
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
});