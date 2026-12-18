import {FlatList, Pressable, Text, View} from 'react-native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import React from 'react';
import {AuthenticatedRootStackParamList, screens} from '../../AppStack';
import {Divider} from '../../Component/Divider';
import {Colors} from '../../Utils/Colors';

export const LandingScreen = ({
  navigation,
}: {
  navigation: NativeStackNavigationProp<AuthenticatedRootStackParamList>;
}) => {
  return (
    <FlatList
      data={screens}
      renderItem={({item, index}) => (
        <Pressable
          android_ripple={{color: Colors.darkGrey}}
          onPress={() => {
            navigation.navigate(item.screen);
          }}
          style={{
            backgroundColor: Colors.white,
          }}>
          {index > 0 && <Divider />}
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
        </Pressable>
      )}
      keyExtractor={(_, index) => `navigationItem${index}`}
    />
  );
};
