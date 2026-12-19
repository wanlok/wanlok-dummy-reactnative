import { createContext } from 'react';
import { HostInstance } from 'react-native';

export const FieldFocusContext = createContext<(field: HostInstance) => void>(
  () => {},
);
