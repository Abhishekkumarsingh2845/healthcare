import React, { useState } from 'react';
import { View, StyleSheet, Text, TouchableOpacity } from 'react-native';

import { moderateScale, scale, verticalScale } from 'react-native-size-matters';
import { useNavigation, useRoute } from '@react-navigation/native';
import CustomHeader from '../../Custom/CustomHeader';
import CustomTextInput from '../../Custom/CustomTextInput';
import CustomButton from '../../Component/CustomBottom';
import { color } from '../../utils/colors';
import { FontConstants } from '../../utils/fonts';
import WrapperComponent from '../../Component/WrapperComponent';
import { AppRoutes } from '../../Navigation/AppRoutes';
import Toast from 'react-native-toast-message';
import { signupUser } from '../../Api/Auth/auth';
import { useDispatch } from 'react-redux';
import { setCredentials } from '../../Redux/slices/authSlice';
import DateTimePickerModal from 'react-native-modal-datetime-picker';

const TravelInfo = () => {
  const navigation = useNavigation<any>();

  const [destination, setDestination] = useState('');
  const [travelDate, setTravelDate] = useState('');
  const [loading, setLoading] = useState(false);
  const [isDatePickerVisible, setDatePickerVisible] = useState(false);

  // Assume email, name, number were stored from previous signup screen
  const route = useRoute<any>();
  const email = route.params?.email || '';

  // adjust path

  const dispatch = useDispatch();
  const handleConfirm = (date: Date) => {
    const formattedDate = `${(date.getMonth() + 1)
      .toString()
      .padStart(2, '0')}/${date.getDate().toString().padStart(2, '0')}/${date
      .getFullYear()
      .toString()}`;
    setTravelDate(formattedDate);
    setDatePickerVisible(false);
  };
  const handleSignup = async () => {
    if (!destination || !travelDate) {
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: 'Please fill all fields',
      });
      return;
    }

    setLoading(true);

    try {
      // Convert travelDate from DD/MM/YYYY to ISO string
      const [day, month, year] = travelDate.split('/');
      const travelDateISO = new Date(`${year}-${month}-${day}`).toISOString();

      const payload = {
        type: 'update',
        email,
        travelDestination: destination,
        travelDate: travelDateISO, // ✅ ISO format
      };

      console.log('payload::', payload);

      const data = await signupUser(payload); // call your API

      if (data?.user) {
        // ✅ Save updated user info in Redux
        dispatch(
          setCredentials({
            token: data.token || '', // if your API returns a token
            user: data.user,
          }),
        );

        Toast.show({
          type: 'success',
          text1: 'Account Updated',
        });

        navigation.reset({
          index: 0,
          routes: [{ name: 'MainTabs', params: { screen: AppRoutes.Home } }],
        });
      } else {
        Toast.show({
          type: 'error',
          text1: 'Signup Failed',
          text2: data?.message || 'Something went wrong',
        });
      }
    } catch (error: any) {
      Toast.show({
        type: 'error',
        text1: 'Signup Failed',
        text2:
          error?.response?.data?.message ||
          error?.message ||
          'Something went wrong',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <WrapperComponent>
      <View style={styles.container}>
        {/* Header */}
        <CustomHeader
          title="Create Account"
          subtitle="Share your Travel Info"
          showsubTitle
          titleStyle={{
            fontFamily: FontConstants.SemiBold,
            fontSize: moderateScale(24),
          }}
          subtitleStyle={{
            fontFamily: FontConstants.Medium,
            fontSize: moderateScale(16),
          }}
        />

        {/* Inputs */}
        <CustomTextInput
          label="Preferred Travel Destination"
          placeholder="Select Travel destination"
          value={destination}
          onChangeText={setDestination}
        />

        <CustomTextInput
          label="Preferred Travel Date"
          placeholder="mm/dd/yyyy"
          onfocusprops={() => setDatePickerVisible(true)}
          value={travelDate}
          onChangeText={setTravelDate}
        />
        <DateTimePickerModal
          isVisible={isDatePickerVisible}
          mode="date"
          onConfirm={handleConfirm}
          onCancel={() => setDatePickerVisible(false)}
        />
        {/* Button */}
        <CustomButton
          title={loading ? 'Signing up...' : 'Signup'}
          OnButtonPress={handleSignup}
          backgroundColor={color.buttonColor}
          customStyle={{ marginTop: verticalScale(90) }}
        />

        {/* Bottom Text */}
        <View style={styles.bottomText}>
          <Text style={styles.accountText}>Already have an account? </Text>
          <TouchableOpacity onPress={() => navigation.navigate('Login')}>
            <Text style={styles.loginText}>Login</Text>
          </TouchableOpacity>
        </View>
      </View>
    </WrapperComponent>
  );
};

export default TravelInfo;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: color.white,
    paddingHorizontal: scale(20),
    paddingTop: verticalScale(20),
  },
  bottomText: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: verticalScale(20),
  },
  accountText: {
    fontFamily: FontConstants.Regular,
    fontSize: scale(13),
    color: color.normalBlack,
  },
  loginText: {
    fontFamily: FontConstants.SemiBold,
    fontSize: scale(13),
    color: color.normalBlack,
  },
});
