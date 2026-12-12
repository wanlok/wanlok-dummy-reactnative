import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {LandingPage} from './Pages/LandingPage';
import {LoanList} from './Pages/LoanList';
import {KeyboardTest} from './Pages/KeyboardTest';

export const screens: {
  name: string;
  screen: any;
}[] = [
  {
    name: 'Loan List',
    screen: 'LoanList',
  },
  {
    name: 'Keyboard Test',
    screen: 'KeyboardTest',
  },
];

export type AuthenticatedRootStackParamList = {
  Landing: undefined;
  LoanList: undefined;
  KeyboardTest: undefined;
};

const AuthenticatedStack = () => {
  const Stack = createNativeStackNavigator<AuthenticatedRootStackParamList>();
  return (
    <Stack.Navigator initialRouteName="Landing">
      <Stack.Screen name="Landing" component={LandingPage} />
      <Stack.Screen name="LoanList" component={LoanList} />
      <Stack.Screen name="KeyboardTest" component={KeyboardTest} />
    </Stack.Navigator>
  );
};

export const AppStack = () => {
  return (
    <NavigationContainer>
      <AuthenticatedStack />
    </NavigationContainer>
  );
};
