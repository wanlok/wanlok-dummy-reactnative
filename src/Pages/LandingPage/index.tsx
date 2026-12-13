import { FlatList, Pressable, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import React from 'react';
import { Divider } from '../../Component/Divider';

const screens = [
  {
    name: 'Loan List',
    href: '/loan-list',
  },
] as const;

export const LandingPage = () => {
  const router = useRouter();
  return (
    <FlatList
      data={screens}
      renderItem={({ item, index }) => (
        <Pressable
          android_ripple={{ color: 'blue' }}
          onPress={() => {
            router.push(item.href);
          }}
          style={{
            backgroundColor: 'white',
          }}
        >
          {index > 0 && <Divider />}
          <View
            style={{
              padding: 16,
            }}
          >
            <Text
              style={{
                fontSize: 16,
              }}
            >
              {item.name}
            </Text>
          </View>
        </Pressable>
      )}
      keyExtractor={(_, index) => `navigationItem${index}`}
    />
  );
};
