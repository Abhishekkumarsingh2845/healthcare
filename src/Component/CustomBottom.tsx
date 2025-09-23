import { ActivityIndicator, StyleSheet, Text, TouchableOpacity } from 'react-native';
import React from 'react';

import { moderateVerticalScale, scale } from 'react-native-size-matters';
import { color } from '../utils/colors';
import { FontConstants } from '../utils/fonts';
import { deviceWidth, scaleToDeviceHeight, scaleToDeviceWidth } from '../utils/responsive';
// import Colors and Fonts

type CustomButtonProps = {
  title: string;
  backgroundColor?: string;
  isLoading?: boolean;
  customStyle?: object;
  textStyle?: object;
  iconShow?: boolean;
  SvgIcon?: React.FC<React.SVGProps<SVGSVGElement>>; // 👈 accept SVG component
  iconStyle?: object;
  loaderColor?: string;
  OnButtonPress?: () => void;
};

const CustomButton = ({
  title,
  backgroundColor,
  isLoading,
  customStyle,
  textStyle,
  iconShow,
  SvgIcon,
  iconStyle,
  loaderColor,
  OnButtonPress,
}: CustomButtonProps) => {
  return (
    <TouchableOpacity
      style={[
        styles.buttonStyle,
        { backgroundColor: backgroundColor ? backgroundColor : color.white },
        customStyle,
      ]}
      onPress={isLoading ? undefined : OnButtonPress}
      activeOpacity={0.9}
    >
      {iconShow && SvgIcon && (
        <SvgIcon
          width={20}
          height={20}
          style={iconStyle}
        />
      )}
      {isLoading ? (
        <ActivityIndicator size={25} color={loaderColor ? loaderColor : color.white} />
      ) : (
        <Text style={[styles.buttonName, textStyle]}>{title}</Text>
      )}
    </TouchableOpacity>
  );
};

export default CustomButton;

const styles = StyleSheet.create({
  buttonStyle: {
    backgroundColor: color.buttonColor,
    width: deviceWidth * 0.95,
    alignSelf: 'center',
    height: scaleToDeviceHeight(54),
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: scale(12),
    flexDirection: 'row',
    columnGap: scaleToDeviceWidth(10),
    
  },
  buttonName: {
    fontSize: scale(13),
    fontFamily:FontConstants.Medium,
    color: color.white,
    lineHeight: moderateVerticalScale(18),
  },
});
