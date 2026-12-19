import { FC, useContext, useRef } from 'react';
import {
  HostInstance,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { FieldFocusContext } from '../Context/FieldFocusContext';
import { Colors } from '../Utils/Colors';

const styles = StyleSheet.create({
  container: {},
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  textInputContainer: {
    backgroundColor: Colors.white,
    borderColor: Colors.darkGrey,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 16,
    paddingRight: 16,
  },
  errorTextInputContainer: {
    borderColor: Colors.red,
  },
  symbol: {
    fontSize: 16,
    fontWeight: 'bold',
    alignSelf: 'flex-start',
    paddingTop: 16,
    paddingBottom: 16,
  },
  textInput: {
    flex: 1,
    fontSize: 16,
    paddingTop: 16,
    paddingBottom: 16,
    paddingLeft: 8,
  },
  errorText: {
    color: Colors.red,
    fontSize: 16,
    marginTop: 8,
  },
});

export const WTextInput: FC<{
  title: string;
  symbol?: string;
  value: string;
  setValue: (text: string) => void;
  isError?: boolean;
}> = ({ title, symbol, value, setValue, isError = false }) => {
  const containerRef = useRef<HostInstance>(null);
  const onFieldFocus = useContext(FieldFocusContext);
  return (
    <View
      ref={containerRef}
      style={{
        ...styles.container,
      }}
    >
      <Text style={styles.title}>{title}</Text>
      <View
        style={[
          styles.textInputContainer,
          isError && styles.errorTextInputContainer,
        ]}
      >
        {!!symbol && <Text style={styles.symbol}>{symbol}</Text>}
        <TextInput
          value={value}
          onChangeText={setValue}
          onFocus={() => {
            if (containerRef.current) {
              onFieldFocus(containerRef.current);
            }
          }}
          multiline
          style={{
            ...styles.textInput,
          }}
        />
      </View>
      {isError && <Text style={styles.errorText}>Error</Text>}
    </View>
  );
};
