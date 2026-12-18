import {FlatList, Text, View} from 'react-native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import React from 'react';
import {AuthenticatedRootStackParamList, screens} from '../../AppStack';
import {Divider} from '../../Component/Divider';
import {WPressable} from '../../Component/WPressable';

export const LandingScreen = ({
  navigation,
}: {
  navigation: NativeStackNavigationProp<AuthenticatedRootStackParamList>;
}) => {
  return (
    <FlatList
      data={screens}
      renderItem={({item}) => (
        <WPressable
          onPress={() => {
            navigation.navigate(item.screen);
          }}>
          <View
            style={{
              padding: 16,
            }}>
            <Text
              style={{
                fontSize: 16,
              }}>
              {item.name}
            </Text>
          </View>
        </WPressable>
      )}
      ItemSeparatorComponent={Divider}
      keyExtractor={(_, index) => `navigationItem${index}`}
    />
  );
};
