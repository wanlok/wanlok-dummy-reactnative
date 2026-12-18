import React, { useState } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { WSelect } from '../../Component/WSelect';
import { WTextInput } from '../../Component/WTextInput';

const currencies = [
  { label: 'HKD', value: 'HKD' },
  { label: 'AUD', value: 'AUD' },
];

const styles = StyleSheet.create({
  container: {
    gap: 16,
    padding: 24,
  },
});

export const CurrencyExchangeScreen = () => {
  const [amount, setAmount] = useState('');
  const [from, setFrom] = useState(currencies[0].value);
  const [to, setTo] = useState(currencies[1].value);
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <WTextInput
        title="Amount"
        symbol="$"
        value={amount}
        setValue={setAmount}
        isError={false}
      />
      <WSelect
        title="From"
        options={currencies}
        value={from}
        onChange={setFrom}
      />
      <WSelect title="To" options={currencies} value={to} onChange={setTo} />
      <WTextInput
        title="Amount"
        symbol="$"
        value={amount}
        setValue={setAmount}
        isError={false}
      />
    </ScrollView>
  );
};
