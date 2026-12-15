import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { WTextInput } from '../../Component/WTextInput';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: 16,
    padding: 24,
  },
});

export const FormScreen = () => {
  const [amount, setAmount] = useState('');
  return (
    <View style={styles.container}>
      <WTextInput
        title="Amount"
        symbol="$"
        value={amount}
        setValue={setAmount}
        isError={false}
      />
    </View>
  );
};
