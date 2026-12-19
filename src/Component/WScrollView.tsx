import { FC } from 'react';
import { ScrollView, ScrollViewProps, View } from 'react-native';
import { FieldFocusContext } from '../Context/FieldFocusContext';
import { useKeyboardScroll } from '../Utils/useKeyboardScroll';

export const WScrollView: FC<ScrollViewProps> = ({ children, ...props }) => {
  const { scrollViewRef, onScroll, keyboardHeight, onFieldFocus } =
    useKeyboardScroll();
  return (
    <ScrollView
      {...props}
      ref={scrollViewRef}
      onScroll={onScroll}
      scrollEventThrottle={16}
    >
      <FieldFocusContext.Provider value={onFieldFocus}>
        {children}
        {keyboardHeight > 0 && <View style={{ height: keyboardHeight }} />}
      </FieldFocusContext.Provider>
    </ScrollView>
  );
};
