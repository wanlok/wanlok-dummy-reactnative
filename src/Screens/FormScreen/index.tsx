import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { WSelect } from '../../Component/WSelect';
import { WTextInput } from '../../Component/WTextInput';

const accounts = [
  { label: 'Savings', value: 'savings' },
  { label: 'Cheque', value: 'cheque' },
  { label: 'Offset', value: 'offset' },
];

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: 16,
    padding: 24,
  },
});

export const FormScreen = () => {
  const [amount, setAmount] = useState('');
  const [account, setAccount] = useState(accounts[0].value);
  return (
    <View style={styles.container}>
      <WTextInput
        title="Amount"
        symbol="$"
        value={amount}
        setValue={setAmount}
        isError={false}
      />
      <WSelect
        title="Account"
        options={accounts}
        value={account}
        onChange={setAccount}
      />
    </View>
  );
};
