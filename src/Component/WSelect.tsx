import { FC } from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import { Colors } from '../Utils/Colors';
import { WSelectControl } from './WSelectControl';

const styles = StyleSheet.create({
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  pickerContainer: {
    backgroundColor: Colors.white,
    borderColor: Colors.darkGrey,
    borderWidth: 1,
    alignItems: Platform.OS === 'ios' ? 'flex-start' : 'stretch',
    padding: Platform.OS === 'ios' ? 16 : 0,
  },
});

export const WSelect: FC<{
  title: string;
  options: { label: string; value: string }[];
  value: string;
  onChange: (value: string) => void;
}> = ({ title, options, value, onChange }) => {
  return (
    <View>
      <Text style={styles.title}>{title}</Text>
      <View style={styles.pickerContainer}>
        <WSelectControl
          title={title}
          options={options}
          value={value}
          onChange={onChange}
        />
      </View>
    </View>
  );
};
