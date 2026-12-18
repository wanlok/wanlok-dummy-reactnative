import {
  ActivityIndicator,
  Pressable,
  StyleProp,
  Text,
  ViewStyle,
} from 'react-native';
import {Colors} from '../Utils/Colors';

export const WButton = ({
  title,
  loading = false,
  onClick,
  style,
}: {
  title: string;
  loading?: boolean;
  onClick: () => void;
  style?: StyleProp<ViewStyle>;
}) => {
  return (
    <Pressable
      android_ripple={{
        color: Colors.darkGrey,
      }}
      style={({pressed}) => [
        {
          flexDirection: 'row',
          backgroundColor: pressed ? Colors.darkGrey : Colors.grey,
          padding: 16,
        },
        style,
      ]}
      onPress={onClick}>
      <Text
        style={{
          color: Colors.black,
          fontSize: 16,
        }}>
        {title}
      </Text>
      {loading && <ActivityIndicator size="small" style={{marginLeft: 8}} />}
    </Pressable>
  );
};
