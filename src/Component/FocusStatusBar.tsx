import * as React from 'react';
import { StatusBar, StatusBarProps } from 'react-native';
import { useIsFocused } from '@react-navigation/native';

interface FocusStatusBarProps extends StatusBarProps {
  // Define any additional props specific to your component
}
const FocusStatusBar: React.FC<FocusStatusBarProps> = (props) => {
  const isFocused = useIsFocused();

  return isFocused ? <StatusBar {...props} /> : null;
}

export default FocusStatusBar;