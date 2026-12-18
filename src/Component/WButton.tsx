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
      style={[
        {
          flexDirection: 'row',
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
    </WPressable>
  );
};
