import React, { ReactNode } from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import FocusStatusBar from './FocusStatusBar';
import { scaleToDeviceHeight } from '../utils/responsive';
import { moderateVerticalScale } from 'react-native-size-matters';


interface WrapperProps {
    children: ReactNode;
    customStyle ?: object;
}

const WrapperComponent: React.FC<WrapperProps> = ({children,customStyle }) => {
    const safeAreaValue = useSafeAreaInsets();
    // console.log("safeAreaValue.top",safeAreaValue);
    return (
        <View style={[styles.container,{ ...customStyle,paddingTop: Platform.OS == 'android' ? scaleToDeviceHeight(safeAreaValue.top+13) : moderateVerticalScale(safeAreaValue.top)}]}>
              <FocusStatusBar barStyle={'dark-content'} />
            {children}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor:'white', // Adjust background color if needed,
    },
});

export default WrapperComponent;