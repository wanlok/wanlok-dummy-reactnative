import {Platform} from 'react-native';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeBottomTabNavigator} from '@react-navigation/bottom-tabs/unstable';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {CurrencyExchangeScreen} from './Screens/CurrencyExchangeScreen';
import {LandingScreen} from './Screens/LandingScreen';
import {LoanListScreen} from './Screens/LoanListScreen';
import {SettingsScreen} from './Screens/SettingsScreen';

export const screens: {
  name: string;
  screen: any;
}[] = [
  {
    name: 'Loan List',
    screen: 'LoanList',
  },
  {
    name: 'Currency Exchange',
    screen: 'CurrencyExchange',
  },
];

export type AuthenticatedRootStackParamList = {
  Landing: undefined;
  LoanList: undefined;
  CurrencyExchange: undefined;
};

const AuthenticatedStack = () => {
  const Stack = createNativeStackNavigator<AuthenticatedRootStackParamList>();
  return (
    <Stack.Navigator initialRouteName="Landing">
      <Stack.Screen name="Landing" component={LandingScreen} />
      <Stack.Screen name="LoanList" component={LoanListScreen} />
      <Stack.Screen
        name="CurrencyExchange"
        component={CurrencyExchangeScreen}
        options={{title: 'Currency Exchange'}}
      />
    </Stack.Navigator>
  );
};

export type MainTabParamList = {
  Test: undefined;
  Settings: undefined;
};

const MainTabs = () => {
  const Tab = createNativeBottomTabNavigator<MainTabParamList>();
  return (
    <Tab.Navigator>
      <Tab.Screen
        name="Test"
        component={AuthenticatedStack}
        options={{
          headerShown: false,
          tabBarIcon: Platform.select({
            ios: {type: 'sfSymbol', name: 'list.bullet'},
            default: {type: 'image', source: {uri: 'ic_tab_list'}},
          }),
        }}
      />
      <Tab.Screen
        name="Settings"
        component={SettingsScreen}
        options={{
          tabBarIcon: Platform.select({
            ios: {type: 'sfSymbol', name: 'gearshape'},
            default: {type: 'image', source: {uri: 'ic_tab_settings'}},
          }),
        }}
      />
    </Tab.Navigator>
  );
};

export const AppStack = () => {
  return (
    <NavigationContainer>
      <MainTabs />
    </NavigationContainer>
  );
};
