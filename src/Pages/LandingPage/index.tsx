import {FlatList, Pressable, SafeAreaView, Text, View} from 'react-native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import React from 'react';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {AuthenticatedRootStackParamList, screens} from '../../AppStack';
import {Divider} from '../../Component/Divider';

export const LandingPage = ({
  navigation,
}: {
  navigation: NativeStackNavigationProp<AuthenticatedRootStackParamList>;
}) => {
  return (
    <SafeAreaProvider>
      <SafeAreaView>
        <FlatList
          style={{
            height: '100%',
          }}
          data={screens}
          renderItem={({item, index}) => (
            <Pressable
              android_ripple={{color: 'blue'}}
              onPress={() => {
                navigation.navigate(item.screen);
              }}
              style={{
                backgroundColor: 'white',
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
      </SafeAreaView>
    </SafeAreaProvider>
  );
};
