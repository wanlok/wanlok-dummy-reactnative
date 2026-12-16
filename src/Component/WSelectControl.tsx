import { Host, Picker } from '@expo/ui';
import { FC } from 'react';

export type WSelectControlProps = {
  title: string;
  options: { label: string; value: string }[];
  value: string;
  onChange: (value: string) => void;
};

export const WSelectControl: FC<WSelectControlProps> = ({
  title,
  options,
  value,
  onChange,
}) => {
  return (
    <Host matchContents>
      <Picker
        selectedValue={value}
        onValueChange={onChange}
        accessibilityLabel={title}
      >
        {options.map(option => (
          <Picker.Item
            key={option.value}
            label={option.label}
            value={option.value}
          />
        ))}
      </Picker>
    </Host>
  );
};
