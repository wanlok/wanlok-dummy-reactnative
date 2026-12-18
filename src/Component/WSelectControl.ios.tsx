import {
  Host,
  HStack,
  Image,
  Menu,
  Picker,
  Spacer,
  Text,
} from '@expo/ui/swift-ui';
import {
  contentShape,
  font,
  pickerStyle,
  shapes,
  tag,
  tint,
} from '@expo/ui/swift-ui/modifiers';
import { FC } from 'react';
import { Colors } from '../Utils/Colors';
import { WSelectControlProps } from './WSelectControlProps';

export const WSelectControl: FC<WSelectControlProps> = ({
  title,
  options,
  value,
  onChange,
}) => {
  const selected = options.find(option => option.value === value);
  return (
    <Host matchContents={{ vertical: true }} style={{ width: '100%' }}>
      <Menu
        modifiers={[tint(Colors.black)]}
        label={
          <HStack modifiers={[contentShape(shapes.rectangle())]}>
            <Text modifiers={[font({ size: 16 })]}>
              {selected?.label ?? ''}
            </Text>
            <Spacer />
            <Image systemName="chevron.up.chevron.down" size={14} />
          </HStack>
        }
      >
        <Picker
          label={title}
          selection={value}
          onSelectionChange={onChange}
          modifiers={[pickerStyle('inline')]}
        >
          {options.map(option => (
            <Text key={option.value} modifiers={[tag(option.value)]}>
              {option.label}
            </Text>
          ))}
        </Picker>
      </Menu>
    </Host>
  );
};
