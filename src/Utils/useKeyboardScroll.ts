import { useCallback, useEffect, useRef, useState } from 'react';
import {
  HostInstance,
  Keyboard,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Platform,
  ScrollViewInstance,
} from 'react-native';

const keyboardGap = 16;
const showEvent =
  Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow';
const hideEvent =
  Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide';

export const useKeyboardScroll = () => {
  const [keyboardHeight, setKeyboardHeight] = useState(0);
  const scrollViewRef = useRef<ScrollViewInstance>(null);
  const scrollY = useRef(0);
  const focusedField = useRef<HostInstance | null>(null);
  const keyboardTop = useRef<number | null>(null);

  const scrollFieldAboveKeyboard = useCallback(() => {
    const field = focusedField.current;
    const top = keyboardTop.current;
    if (!field || top === null) {
      return;
    }
    field.measureInWindow((_x, y, _width, height) => {
      const hidden = y + height - (top - keyboardGap);
      if (hidden > 0) {
        scrollViewRef.current?.scrollTo({
          y: scrollY.current + hidden,
          animated: true,
        });
      }
    });
  }, []);

  useEffect(() => {
    const show = Keyboard.addListener(showEvent, event => {
      keyboardTop.current = event.endCoordinates.screenY;
      setKeyboardHeight(event.endCoordinates.height);
    });
    const hide = Keyboard.addListener(hideEvent, () => {
      keyboardTop.current = null;
      setKeyboardHeight(0);
    });
    return () => {
      show.remove();
      hide.remove();
    };
  }, []);

  useEffect(() => {
    if (keyboardHeight > 0) {
      requestAnimationFrame(scrollFieldAboveKeyboard);
    }
  }, [keyboardHeight, scrollFieldAboveKeyboard]);

  const onFieldFocus = useCallback(
    (field: HostInstance) => {
      focusedField.current = field;
      scrollFieldAboveKeyboard();
    },
    [scrollFieldAboveKeyboard],
  );

  const onScroll = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      scrollY.current = event.nativeEvent.contentOffset.y;
    },
    [],
  );

  return { scrollViewRef, onScroll, keyboardHeight, onFieldFocus };
};
