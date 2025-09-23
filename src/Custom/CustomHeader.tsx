import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, TextStyle } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import BackIcon from '../assets/images/arrow-left.svg';
import { scaleToDeviceWidth } from '../utils/responsive';
import { color } from '../utils/colors';
import { moderateScale } from 'react-native-size-matters';
import { FontConstants } from '../utils/fonts';

type Props = {
  showBackArrow?: boolean;
  title: string;
  title2: string; // Edit text
  subtitle?: string;
  onBack?: () => void;
  backStyle?: object;
  showsubTitle?: boolean;
  titleStyle?: TextStyle;
  subtitleStyle?: TextStyle;
};

const CustomHeader: React.FC<Props> = ({
  showBackArrow = false,
  title,
  subtitle,
  onBack,
  backStyle,
  showsubTitle,
  titleStyle,
  subtitleStyle,
  title2
}) => {
const navigation = useNavigation<any>();

  return (
    <View style={styles.container}>
      {/* Back + Title */}
      <View style={styles.row}>
        {showBackArrow && (
          <TouchableOpacity
            style={[styles.backButton, backStyle]}
            onPress={onBack || (() => navigation.goBack())}
          >
            <BackIcon width={24} height={24} />
          </TouchableOpacity>
        )}
        <Text style={[styles.title, titleStyle]} numberOfLines={1}>
          {title}
        </Text>
      </View>

      {/* Subtitle + Inline Edit */}
      {showsubTitle && subtitle ? (
        <Text style={[styles.subtitle, subtitleStyle]}>
          {subtitle}
          {title2 ? (
            <Text> </Text> // ek space before Edit
          ) : null}
          {title2 ? (
            <Text style={styles.inlineEdit} onPress={() => console.log('Edit pressed')}>
              {title2}
            </Text>
          ) : null}
        </Text>
      ) : null}
    </View>
  );
};

export default CustomHeader;

const styles = StyleSheet.create({
  container: {
    marginBottom: 10,
    marginTop:10

  },
  row: {
    position: 'relative',
    height: scaleToDeviceWidth(40),
    justifyContent: 'center',
  },
  backButton: {
    position: 'absolute',
    left: 0,
    top: 0,
    width: scaleToDeviceWidth(40),
    height: scaleToDeviceWidth(40),
    justifyContent: 'center',
    alignItems: 'center',
     zIndex: 10,
  },
  title: {
    position: 'absolute',
    left: 0,
    right: 0,
    textAlign: 'center',
   
    fontWeight: '700',
    color: '#0D1B2A',
  },
  subtitle: {
   
    color: '#555',
    marginTop: 15,
  
  },
  inlineEdit: {
    fontSize:moderateScale(14),
    fontFamily: FontConstants.SemiBold,
    color: color.normalBlack, // blue link style
  },
});
