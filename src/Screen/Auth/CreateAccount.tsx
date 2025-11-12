import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Text,
  TextInput,
} from 'react-native';
import { moderateScale, scale, verticalScale } from 'react-native-size-matters';
import { useNavigation } from '@react-navigation/native';
import CustomHeader from '../../Custom/CustomHeader';
import CustomTextInput from '../../Custom/CustomTextInput';
import CustomButton from '../../Component/CustomBottom';
import { color } from '../../utils/colors';
import { FontConstants } from '../../utils/fonts';
import WrapperComponent from '../../Component/WrapperComponent';
import { AppRoutes } from '../../Navigation/AppRoutes';
import {
  scaleToDeviceHeight,
  scaleToDeviceWidth,
} from '../../utils/responsive';
import DropdownIcon from '../../assets/images/Dropdown.svg';
import Toast from 'react-native-toast-message';
import { useMutation } from '@tanstack/react-query';
import { signupUser } from '../../Api/Auth/auth';
import { useDispatch, useSelector } from 'react-redux';
import { setCredentials } from '../../Redux/slices/authSlice';
import CountryPicker, {
  Country,
  CountryCode,
} from 'react-native-country-picker-modal';
import { Image } from 'react-native-svg';

const CreateAccount = () => {
  const navigation = useNavigation<any>();
  const dispatch = useDispatch();
  const fcmToken = useSelector((state: any) => state.auth.fcmToken);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [countryCode, setCountryCode] = useState<CountryCode>('IN');
  const [callingCode, setCallingCode] = useState('91');
  const [withCountryModal, setWithCountryModal] = useState(false);

  const signupMutation = useMutation({
    mutationFn: (data: {
      type: 'create';
      name: string;
      email: string;
      number: string;
      fcmToken: string;
    }) => {
      console.log('Body in mutationFn:', data);
      return signupUser(data);
    },

    onSuccess: (res: any) => {
      const data = res;
      // extract the actual user data
      console.log('signup data::', data);

      if (!data?.email) {
        Toast.show({
          type: 'error',
          text1: 'Signup Failed',
          text2: 'User data missing',
        });
        return;
      }

      // Save in Redux
      dispatch(
        setCredentials({
          token: res.token || '', // if your API returns token
          user: data,
        }),
      );

      // Toast.show({
      //   type: 'success',
      //   text1: `OTP sent to ${data.otp}`,
      // });

      // Navigate to VerifyAccount
      navigation.navigate(AppRoutes.VerifyAccount, {
        email: data.email,
        otp: data.otp,
        fromCreateAccount: true,
      });
    },

    onError: (error: any) => {
      Toast.show({
        type: 'error',
        text1: 'Signup Failed',
        text2:
          error?.response?.data?.message ||
          error?.message ||
          'Something went wrong',
      });
    },
  });
  const handlePhoneChange = (text: string) => {
    const numericValue = text.replace(/[^0-9]/g, '');

    // ✅ Allow only up to 14 digits
    if (numericValue.length > 15) {
      return;
    }

    setPhone(numericValue);
  };

  // ✅ Validation + API trigger
  const handleSignup = () => {
    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();

    // ✅ Check all required fields individually
    if (!trimmedName) {
      return Toast.show({ type: 'error', text1: 'Full Name is required' });
    }
    if (!trimmedEmail) {
      return Toast.show({ type: 'error', text1: 'Email is required' });
    }
    if (!trimmedPhone) {
      return Toast.show({ type: 'error', text1: 'Phone number is required' });
    }

    // ✅ Gmail-only validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      return Toast.show({
        type: 'error',
        text1: 'Invalid Email',
        text2: 'Please enter a valid Gmail address (e.g., example@.com)',
      });
    }

    // ✅ Phone number validation
    if (trimmedPhone.length < 7 || trimmedPhone.length > 15) {
      return Toast.show({
        type: 'error',
        text1: 'Invalid Phone Number',
        text2: 'Phone number must be between 7 to 15 digits',
      });
    }
    console.log('payloada::', trimmedName, trimmedEmail, trimmedPhone);
    // ✅ Call API if all valid
    signupMutation.mutate({
      type: 'create',
      name: trimmedName,
      email: trimmedEmail,
      number: trimmedPhone,
      fcmToken: fcmToken || '',
    });
  };

  return (
    <WrapperComponent>
      <View style={styles.container}>
        <CustomHeader
          title="Create Account"
          subtitle="Start your visa application journey"
          showsubTitle
          titleStyle={{
            fontFamily: FontConstants.Medium,
            fontSize: moderateScale(24),
          }}
          subtitleStyle={{
            fontFamily: FontConstants.Regular,
            fontSize: moderateScale(14),
          }}
        />

        {/* Full Name */}
        <CustomTextInput
          label="Full Name"
          placeholder="Enter your full name"
          value={fullName}
          onChangeText={setFullName}
        />

        {/* Email */}
        <CustomTextInput
          label="Email"
          placeholder="Enter your Gmail address"
          value={email.toLowerCase()}
          onChangeText={setEmail}
        />

        {/* Phone Number */}
        <Text style={styles.label}>Mobile Number</Text>
        <View style={styles.phoneRow}>
          <TouchableOpacity
            style={styles.countryContainer}
            onPress={() => setWithCountryModal(true)}
          >
            <CountryPicker
              countryCode={countryCode}
              withFilter
              withFlag
              withCallingCode
              withAlphaFilter
              withEmoji
              onSelect={(country: Country) => {
                setCountryCode(country.cca2);
                setCallingCode(country.callingCode[0]);
              }}
              visible={withCountryModal}
              onClose={() => setWithCountryModal(false)}
            />

            <Text style={styles.countryCode}>+{callingCode}</Text>
          </TouchableOpacity>

          <TextInput
            style={styles.phoneInput}
            placeholder="Enter your phone number"
            keyboardType="number-pad"
            value={phone}
            onChangeText={handlePhoneChange}
          />
        </View>

        {/* Continue Button */}
        <CustomButton
          title={signupMutation.isLoading ? 'Creating...' : 'Continue'}
          OnButtonPress={handleSignup}
          backgroundColor={color.buttonColor} // Replace with your color
          disabled={signupMutation.isLoading}
          customStyle={{ marginTop: verticalScale(80) }}
        />

        {/* Footer */}
        <View style={styles.bottomText}>
          <Text style={styles.accountText}>Already have an account? </Text>
          <TouchableOpacity
            onPress={() => navigation.navigate(AppRoutes.Welcome)}
          >
            <Text style={styles.loginText}>Login</Text>
          </TouchableOpacity>
        </View>
      </View>
    </WrapperComponent>
  );
};

export default CreateAccount;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: color.white,
    padding: 15,
  },
  bottomText: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: verticalScale(20),
  },
  accountText: {
    fontFamily: FontConstants.Regular,
    fontSize: scale(14),
    color: color.normalBlack,
  },
  loginText: {
    fontFamily: FontConstants.SemiBold,
    fontSize: scale(14),
    color: color.normalBlack,
  },
  label: {
    fontSize: scale(14),
    fontFamily: FontConstants.SemiBold,
    color: color.normalBlack,
    marginBottom: scale(6),
  },
  phoneRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: scaleToDeviceHeight(18),
    gap: 12,
  },
  countryContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#EAEAEA',
    backgroundColor: '#fff',
    height: scaleToDeviceHeight(48),
    width: scaleToDeviceWidth(80),
    borderRadius: scaleToDeviceWidth(12),
  },
  countryCode: {
    fontSize: moderateScale(16),
    fontFamily: FontConstants.Medium,
    color: '#667085',
    right: moderateScale(4),
  },
  phoneInput: {
    flex: 1,
    height: scaleToDeviceHeight(48),
    borderWidth: 1,
    borderColor: '#EAEAEA',
    paddingHorizontal: scaleToDeviceWidth(20),
    backgroundColor: '#fff',
    borderRadius: scaleToDeviceWidth(12),
    fontSize: moderateScale(14),
    color: color.normalBlack,
    fontFamily: FontConstants.Regular,
  },
});
