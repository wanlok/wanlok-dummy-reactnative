import React, { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-screens/experimental';
import { WButton } from '../../Component/WButton';
import { WSelect } from '../../Component/WSelect';
import { WTextInput } from '../../Component/WTextInput';

const currencies = [
  { label: 'HKD', value: 'HKD' },
  { label: 'AUD', value: 'AUD' },
];

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollViewContainer: {
    gap: 16,
    padding: 24,
  },
  footer: {
    padding: 24,
  },
  button: {
    justifyContent: 'center',
  },
});

export const CurrencyExchangeScreen = () => {
  const [amount, setAmount] = useState('');
  const [from, setFrom] = useState(currencies[0].value);
  const [to, setTo] = useState(currencies[1].value);
  return (
    <SafeAreaView style={styles.container} edges={{ bottom: true }}>
      <ScrollView contentContainerStyle={styles.scrollViewContainer}>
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
      <View style={styles.footer}>
        <WButton
          title="Convert"
          onClick={() => {}}
          style={styles.button}
          loading={true}
        />
      </View>
    </SafeAreaView>
  );
};
