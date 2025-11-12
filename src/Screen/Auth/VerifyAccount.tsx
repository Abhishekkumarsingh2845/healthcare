import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from 'react-native';

import { useNavigation, useRoute } from '@react-navigation/native';
import ResendIcon from '../../assets/images/Loader.svg';
import CustomHeader from '../../Custom/CustomHeader';
import WrapperComponent from '../../Component/WrapperComponent';
import { FontConstants } from '../../utils/fonts';
import { moderateScale, scale } from 'react-native-size-matters';
import {
  scaleToDeviceHeight,
  scaleToDeviceWidth,
} from '../../utils/responsive';
import CustomButton from '../../Component/CustomBottom';
import { color } from '../../utils/colors';

import { useMutation } from '@tanstack/react-query';
import { resendOtp, verifyOtp } from '../../Api/Auth/auth';
import Toast from 'react-native-toast-message';
import { AppRoutes } from '../../Navigation/AppRoutes';
import { useDispatch } from 'react-redux';
import { setCredentials } from '../../Redux/slices/authSlice';

const VerifyAccount = () => {
  const navigation = useNavigation();
  const route = useRoute<any>();
  const email = route.params?.email || ''; // ✅ get email from params
  const result = route.params?.result || null;

  console.log('result in verify account::', result);

  const dispatch = useDispatch();
  const fromCreateAccount = route.params?.fromCreateAccount || false;
  useEffect(() => {
    if (result) {
      Toast.show({
        type: 'info',
        text1: 'Your OTP',
        text2: `OTP: ${result}`,
        visibilityTime: 8645358000,
      });
    }
  }, [result]);
  const [timer, setTimer] = useState(30);
  const [isResending, setIsResending] = useState(false);
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const inputRefs = useRef<any[]>([]);

  // ✅ Handle Login navigation (same as before)
  const handleLogin = () => {
    if (fromCreateAccount) {
      navigation.navigate(AppRoutes.TravelInfo, {
        email: email,
      });
    } else {
      navigation.reset({
        index: 0,
        routes: [{ name: 'MainTabs', params: { screen: AppRoutes.Home } }],
      });
    }
  };

  // ✅ Timer logic
  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => setTimer(prev => prev - 1), 1000);
      return () => clearInterval(interval);
    }
  }, [timer]);

  // ✅ OTP box change handling
  const handleChange = (text: string, index: number) => {
    const newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);
    if (text && index < otp.length - 1) inputRefs.current[index + 1].focus();
  };

  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  // ✅ Resend OTP mutation
  const resendMutation = useMutation({
    mutationFn: (payload: { email: string }) => resendOtp(payload),
    onSuccess: res => {
      console.log('✅ Resend OTP Success Response:', res);
      // Toast.show({
      //   type: 'success',
      //   text1: 'Success',
      //   text2: String(res) || 'OTP sent successfully',
      //   visibilityTime: 9000,
      // });
      setTimer(30);
    },
    onError: (err: any) => {
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: err?.response?.data?.message || 'Failed to resend OTP',
      });
    },
    onSettled: () => setIsResending(false),
  });
  const handleResend = () => {
    setOtp(['', '', '', '', '', '']);
    if (isResending) return;
    setIsResending(true);
    resendMutation.mutate({ email });
  };

  // ✅ Verify OTP mutation
  const verifyMutation = useMutation({
    mutationFn: (payload: { email: string; otp: string }) => verifyOtp(payload),
    onSuccess: data => {
      console.log('✅ Verify OTP success response:', data); // 👈 log success response here
      dispatch(
        setCredentials({
          token: data.token || '', // if your API returns token
          user: data?.user || null,
        }),
      );
      // Toast.show({
      //   type: 'success',
      //   text1: 'Success',
      //   text2: 'OTP verified successfully',
      // });

      handleLogin(); // ✅ proceed after verify
    },
    onError: (err: any) => {
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: err?.response?.data?.message || 'Invalid OTP',
      });
    },
  });

  const handleVerify = () => {
    const otpCode = otp.join('');
    console.log('otpcodde::', otpCode);

    if (otpCode.length !== 6) {
      Alert.alert('Error', 'Please enter 6-digit OTP');
      return;
    }
    verifyMutation.mutate({ email, otp: otpCode });
  };

  return (
    <WrapperComponent>
      <View style={styles.container}>
        <CustomHeader
          title="Verify Account"
          subtitle={`We have sent 6-digit verification code on your ${email}`}
          showsubTitle
          titleStyle={{
            fontFamily: FontConstants.SemiBold,
            fontSize: moderateScale(24),
          }}
          subtitleStyle={{
            fontFamily: FontConstants.Regular,
            fontSize: moderateScale(14),
            textAlign: 'left',
            lineHeight: 26,
          }}
          showBackArrow
        />

        {/* OTP Inputs */}
        <View style={styles.otpContainer}>
          {otp.map((digit, index) => (
            <TextInput
              key={index}
              ref={ref => (inputRefs.current[index] = ref)}
              style={styles.otpBox}
              maxLength={1}
              keyboardType="number-pad"
              value={digit}
              onChangeText={text => handleChange(text, index)}
              onKeyPress={e => handleKeyPress(e, index)}
            />
          ))}
        </View>

        {/* Timer / Resend */}
        {timer > 0 ? (
          <Text style={styles.timerText}>
            00:{timer < 10 ? `0${timer}` : timer}
          </Text>
        ) : (
          <TouchableOpacity
            style={styles.resendContainer}
            onPress={handleResend}
          >
            {isResending ? (
              <ActivityIndicator size="small" color="#0D1B2A" />
            ) : (
              <>
                <ResendIcon />
                <Text style={styles.resendText}>Resend</Text>
              </>
            )}
          </TouchableOpacity>
        )}

        {/* Verify Button */}
        <CustomButton
          title={verifyMutation.isPending ? 'Verifying...' : 'Login'}
          OnButtonPress={handleVerify}
          customStyle={styles.loginBtn}
        />
      </View>
    </WrapperComponent>
  );
};

export default VerifyAccount;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 15,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 30,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginLeft: 15,
    color: '#0D1B2A',
  },
  subText: {
    fontSize: 14,
    color: '#555',
    marginBottom: 20,
  },
  editText: {
    fontWeight: '600',
    color: '#0D1B2A',
  },
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    marginBottom: 15,
    top: 20,
  },
  otpBox: {
    width: scaleToDeviceWidth(60),
    height: scaleToDeviceHeight(60),
    borderWidth: 1,
    borderColor: '#D9DCE0',
    borderRadius: 20,
    textAlign: 'center',
    fontSize: moderateScale(32),
    color: color.normalBlack,
    alignSelf: 'center',
    backgroundColor: '#FDFDFD',
  },
  timerText: {
    textAlign: 'center',
    marginVertical: 10,
    fontSize: 16,
    fontWeight: '600',
    color: '#0D1B2A',
    top: 10,
  },
  resendContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 10,
    top: 20,
  },
  resendText: {
    fontSize: moderateScale(14),
    fontFamily: FontConstants.Medium,
    color: color.normalBlack,
  },
  loginBtn: {
    backgroundColor: '#1D2D44',
    paddingVertical: 15,
    borderRadius: 12,
    top: 150,
  },
  loginText: {
    color: '#fff',
    fontWeight: '600',
    textAlign: 'center',
    fontSize: 16,
  },
});
