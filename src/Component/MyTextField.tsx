import { FC } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  textInputContainer: {
    backgroundColor: 'white',
    borderColor: 'black',
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  errorTextInputContainer: {
    backgroundColor: 'white',
    borderColor: 'red',
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  textInputText: {
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'right',
    width: 32,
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
    paddingRight: 16,
  },
  errorText: {
    color: 'red',
    fontSize: 16,
    marginTop: 8,
  },
});

export const MyTextField: FC<{
  title: string;
  value: string;
  setValue: (text: string) => void;
  isError?: boolean;
}> = ({ title, value, setValue, isError = false }) => {
  return (
    <View
      style={{
        ...styles.container,
      }}
    >
      <Text style={styles.title}>{title}</Text>
      <View
        style={
          isError ? styles.errorTextInputContainer : styles.textInputContainer
        }
      >
        <Text style={styles.textInputText}>$</Text>
        <TextInput
          value={value}
          onChangeText={setValue}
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
