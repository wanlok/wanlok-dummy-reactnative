import {ReactNode} from 'react';
import {Platform, Pressable, StyleProp, ViewStyle} from 'react-native';
import {Colors} from '../Utils/Colors';

export const WPressable = ({
  children,
  onPress,
  style,
  backgroundColor = Colors.white,
  pressedColor = Colors.lightGrey,
  disabled = false,
}: {
  children: ReactNode;
  onPress: () => void;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  backgroundColor?: string;
  pressedColor?: string;
}) => {
  return (
    <Pressable
      android_ripple={{
        color: Colors.darkGrey,
      }}
      style={({pressed}) => [
        {
          backgroundColor:
            pressed && Platform.OS === 'ios' ? pressedColor : backgroundColor,
        },
        style,
      ]}
      disabled={disabled}
      onPress={onPress}>
      {children}
    </Pressable>
  );
};
