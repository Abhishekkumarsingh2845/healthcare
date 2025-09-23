import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ActivityIndicator } from 'react-native';

import { useNavigation, useRoute } from '@react-navigation/native';
import ResendIcon from  '../../assets/images/Loader.svg'
import CustomHeader from '../../Custom/CustomHeader';
import WrapperComponent from '../../Component/WrapperComponent';
import { FontConstants } from '../../utils/fonts';
import { moderateScale, scale } from 'react-native-size-matters';
import { scaleToDeviceWidth } from '../../utils/responsive';
import CustomButton from '../../Component/CustomBottom';
import { color } from '../../utils/colors';
import { AppRoutes } from '../../Navigation/AppRoutes';

const VerifyAccount= () => {
  const navigation = useNavigation();
  const [otp, setOtp] = useState(['0', '0', '0', '0']);
  const [timer, setTimer] = useState(30);
  const [isResending, setIsResending] = useState(false);
  const route = useRoute<any>();
  const fromCreateAccount = route.params?.fromCreateAccount || false;
const handleLogin = () => {
  if (fromCreateAccount) {
    // Signup flow
    navigation.navigate(AppRoutes.TravelInfo);
  } else {
    // Normal login → directly open MainTabs with Home as default
    navigation.reset({
      index: 0,
      routes: [
        {
          name: "MainTabs",
          params: { screen: AppRoutes.Home },
        },
      ],
    });
  }
};


  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => {
        setTimer(prev => prev - 1);
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [timer]);

  const handleChange = (text: string, index: number) => {
    const newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);
  };

  const handleResend = () => {
    setIsResending(true);
    setTimeout(() => {
      setIsResending(false);
      setTimer(30); // reset timer
    }, 2000); // simulate API call
  };

  return (
    <WrapperComponent>
    <View style={styles.container}>
      {/* Custom Header */}
     <CustomHeader
     title='Verify Account'
     subtitle='We have sent 4-digit verification code on your john@evisa.com '
     showsubTitle
     titleStyle={{fontFamily:FontConstants.SemiBold,fontSize:moderateScale(24)}}
     subtitleStyle={{fontFamily:FontConstants.Regular ,fontSize:moderateScale(14),textAlign:'left',lineHeight:26}}
     showBackArrow
    
     title2='Edit'/>
      {/* OTP Input Boxes */}
      <View style={styles.otpContainer}>
        {otp.map((digit, index) => (
          <TextInput
            key={index}
            style={styles.otpBox}
            maxLength={1}
            keyboardType="number-pad"
            value={digit}
            
            onChangeText={(text) => handleChange(text, index)}
          />
        ))}
      </View>

      {/* Timer / Resend */}
      {timer > 0 ? (
        <Text style={styles.timerText}>
          00:{timer < 10 ? `0${timer}` : timer}
        </Text>
      ) : (
        <TouchableOpacity style={styles.resendContainer} onPress={handleResend}>
          {isResending ? (
            <ActivityIndicator size="small" color="#0D1B2A" />
          ) : (
            <>
            <ResendIcon/>
             
              
              <Text style={styles.resendText}>Resend</Text>
            </>
          )}
        </TouchableOpacity>
      )}
<CustomButton
  title='Login'
  OnButtonPress={handleLogin}
  customStyle={styles.loginBtn}
/>
      {/* Login Button */}
      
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
    top:20
    
  },
  otpBox: {
    width:65,
    height: 65,
    borderWidth: 1,
    borderColor: '#D9DCE0',
    borderRadius: 20,
    textAlign: 'center',
    fontSize: moderateScale(32),
    color:'#B0B6BE',
    alignSelf:'center',
    backgroundColor: '#FDFDFD',
  },
  timerText: {
    textAlign: 'center',
    marginVertical: 10,
    fontSize: 16,
    fontWeight: '600',
    color: '#0D1B2A',
    top:10
  },
  resendContainer: {
    
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 10,
    top:20
  },
  resendText: {
    fontSize: moderateScale(14),
   fontFamily:FontConstants.Medium,
    color: color.normalBlack,
  },
  loginBtn: {
    backgroundColor: '#1D2D44',
    paddingVertical: 15,
    borderRadius: 12,
   top:150
  },
  loginText: {
    color: '#fff',
    fontWeight: '600',
    textAlign: 'center',
    fontSize: 16,
  },
});
