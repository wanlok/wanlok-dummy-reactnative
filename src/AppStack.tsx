import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {LandingPage} from './Pages/LandingPage';
import {LoanList} from './Pages/LoanList';

export const screens: {
  name: string;
  screen: any;
}[] = [
  {
    name: 'Loan List',
    screen: 'LoanList',
  },
];

export type AuthenticatedRootStackParamList = {
  Landing: undefined;
  LoanList: undefined;
};

const AuthenticatedStack = () => {
  const Stack = createNativeStackNavigator<AuthenticatedRootStackParamList>();
  return (
    <Stack.Navigator initialRouteName="Landing">
      <Stack.Screen name="Landing" component={LandingPage} />
      <Stack.Screen name="LoanList" component={LoanList} />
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
