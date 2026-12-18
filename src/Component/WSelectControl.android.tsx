import {
  ExposedDropdownMenu,
  ExposedDropdownMenuBox,
  Host,
  Icon,
  SelectableDropdownMenuItem,
  Text,
  TextField,
  TextFieldRef,
} from '@expo/ui/jetpack-compose';
import {
  fillMaxWidth,
  menuAnchor,
  onVisibilityChanged,
} from '@expo/ui/jetpack-compose/modifiers';
import { FC, useEffect, useRef, useState } from 'react';
import { Colors } from '../Utils/Colors';
import { WSelectControlProps } from './WSelectControlProps';

export const WSelectControl: FC<WSelectControlProps> = ({
  options,
  value,
  onChange,
}) => {
  const [expanded, setExpanded] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const textFieldRef = useRef<TextFieldRef>(null);
  const selectedLabel =
    options.find(option => option.value === value)?.label ?? '';

  // The TextField is uncontrolled, so push the label once the view is on screen.
  useEffect(() => {
    if (isVisible) {
      textFieldRef.current?.setText(selectedLabel);
    }
  }, [selectedLabel, isVisible]);

  return (
    <Host matchContents={{ vertical: true }} style={{ width: '100%' }}>
      <ExposedDropdownMenuBox
        expanded={expanded}
        onExpandedChange={setExpanded}
        modifiers={[fillMaxWidth()]}
      >
        <TextField
          ref={textFieldRef}
          readOnly
          textStyle={{ fontSize: 16 }}
          colors={{
            focusedContainerColor: Colors.transparent,
            unfocusedContainerColor: Colors.transparent,
            focusedIndicatorColor: Colors.transparent,
            unfocusedIndicatorColor: Colors.transparent,
          }}
          modifiers={[
            fillMaxWidth(),
            menuAnchor(),
            onVisibilityChanged(visible => setIsVisible(visible)),
          ]}
        >
          <TextField.TrailingIcon>
            <Icon
              source={
                expanded
                  ? require('./keyboard_arrow_up.xml')
                  : require('./keyboard_arrow_down.xml')
              }
              size={24}
            />
          </TextField.TrailingIcon>
        </TextField>
        <ExposedDropdownMenu
          expanded={expanded}
          onDismissRequest={() => setExpanded(false)}
        >
          {options.map(option => (
            <SelectableDropdownMenuItem
              key={option.value}
              selected={option.value === value}
              onClick={() => {
                onChange(option.value);
                setExpanded(false);
              }}
            >
              <SelectableDropdownMenuItem.Text>
                <Text>{option.label}</Text>
              </SelectableDropdownMenuItem.Text>
            </SelectableDropdownMenuItem>
          ))}
        </ExposedDropdownMenu>
      </ExposedDropdownMenuBox>
    </Host>
  );
};
