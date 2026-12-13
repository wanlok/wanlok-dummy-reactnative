import {Stack} from 'expo-router';

export default function TestLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{title: 'Landing'}} />
      <Stack.Screen name="loan-list" options={{title: 'Loan List'}} />
    </Stack>
  );
}
