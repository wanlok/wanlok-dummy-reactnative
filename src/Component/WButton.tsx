import {ActivityIndicator, StyleProp, Text, ViewStyle} from 'react-native';
import {Colors} from '../Utils/Colors';
import {WPressable} from './WPressable';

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
    <WPressable
      backgroundColor={Colors.grey}
      pressedColor={Colors.darkGrey}
      disabled={loading}
      style={[
        {
          flexDirection: 'row',
          padding: 16,
        },
        style,
      ]}
      onPress={onClick}>
      {loading ? (
        <ActivityIndicator size="small" color={Colors.black} />
      ) : (
        <Text
          style={{
            color: Colors.black,
            fontSize: 16,
          }}>
          {title}
        </Text>
      )}
    </WPressable>
  );
};
