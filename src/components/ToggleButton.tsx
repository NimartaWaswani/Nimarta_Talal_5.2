import React, { useState } from 'react';
import { Pressable, Text, StyleSheet } from 'react-native';

const ToggleButton = () => {
  const [isOn, setIsOn] = useState(false);

  return (
    <Pressable
      style={[styles.button, { backgroundColor: isOn ? 'green' : 'gray' }]}
      onPress={() => setIsOn(prev => !prev)}
      testID="toggle-button"
    >
      <Text style={styles.text}>{isOn ? 'ON' : 'OFF'}</Text>
    </Pressable>
  );
};

export default ToggleButton;

const styles = StyleSheet.create({
  button: {
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  text: {
    color: 'white',
    fontWeight: 'bold',
  },
});
