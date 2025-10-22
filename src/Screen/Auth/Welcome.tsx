import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Alert,
  TouchableOpacity,
} from "react-native";
import { moderateScale, moderateVerticalScale, scale } from "react-native-size-matters";
import CustomTextInput from "../../Custom/CustomTextInput";
import CustomHeader from "../../Custom/CustomHeader";
import CustomButton from "../../Component/CustomBottom";
import { color } from "../../utils/colors";
import { FontConstants } from "../../utils/fonts";
import WrapperComponent from "../../Component/WrapperComponent";
import { AppRoutes } from "../../Navigation/AppRoutes";
import Toast from "react-native-toast-message";
import { useMutation } from "@tanstack/react-query";
import { loginUser } from "../../Api/Auth/auth";
import { getMessaging } from "@react-native-firebase/messaging";
import { useDispatch } from "react-redux";
import { setCredentials } from "../../Redux/slices/authSlice";
import { getFcmToken } from "../../utils/fcm";



const Welcome = ({ navigation }: any) => {
  const dispatch = useDispatch();
  const [email, setEmail] = useState("");

  // 🔹 React Query mutation for login
 const mutation = useMutation({
  mutationFn: loginUser,
  onSuccess: (data: any) => {
    console.log("✅ Login Success Raw Response:", data);

    const result = data?.data || data; // handle both cases
    const userExists = result?.userExists;
console.log("response::",result)
   if(!userExists){
    Toast.show({
      type:'error',
      text1:'User does not exist'
    })
   }
    if (userExists) {
      dispatch(
        setCredentials({
          token: result?.token || "",
          user: result?.user || null,
        })
      );

      Toast.show({
        type: "success",
        text1: "Login Successful",
        text2: "OTP sent successfully",
      });

      navigation.navigate(AppRoutes.VerifyAccount, { email });
    } else {
      Toast.show({
        type: "info",
        text1: "New User",
        text2: "Please create your account first",
      });
      navigation.navigate(AppRoutes.CreateAccount, { email });
    }
  },
  onError: (error: any) => {
    console.error("❌ Login Error:", error);
    const message =
      error?.response?.data?.message ||
      error?.message ||
      "Something went wrong. Please try again.";
    Toast.show({
      type: "error",
      text1: "Login Failed",
      text2: message,
    });
  },
});


 const handleContinue = async () => {
  const trimmedEmail = email.trim();

  if (!trimmedEmail) {
    Toast.show({ type: 'error', text1: 'Missing Field', text2: 'Please enter your email address' });
    return;
  }

  const gmailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
  if (!gmailRegex.test(trimmedEmail)) {
    Toast.show({ type: 'error', text1: 'Invalid Email', text2: 'Please enter a valid Gmail address (example@gmail.com)' });
    return;
  }

  try {
    
    mutation.mutate({
      email: trimmedEmail,
  
    });
  } catch (error) {
    console.error('⚠️ FCM Token Error:', error);
    Toast.show({
      type: 'error',
      text1: 'Device Token Error',
      text2: 'Failed to fetch FCM token',
    });
  }
};


  return (
    <WrapperComponent>
      <View style={styles.container}>
        <CustomHeader
          title="Welcome!"
          subtitle="Enter your email to receive an OTP"
          titleStyle={{
            fontFamily: FontConstants.SemiBold,
            fontSize: moderateVerticalScale(24),
          }}
          showsubTitle
          subtitleStyle={{
            fontFamily: FontConstants.Regular,
            fontSize: moderateScale(16),
          }}
        />

        <View style={{ marginTop: 40 }}>
          <CustomTextInput
            label="Email"
            placeholder="Enter your email address"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <Text style={styles.terms}>
            By continuing, you agree to our{" "}
            <Text
              style={styles.link}
              onPress={() => navigation.navigate(AppRoutes.Terms)}
            >
              Terms of Use
            </Text>
          </Text>
        </View>

        <CustomButton
          title={mutation.isPending ? "Please wait..." : "Continue"}
          OnButtonPress={handleContinue}
          backgroundColor={color.buttonColor}
          disabled={mutation.isPending}
          customStyle={styles.button}
        />

        <View style={styles.footer}>
          <Text style={styles.footerText}>Don’t have an account? </Text>
          <TouchableOpacity
            onPress={() => navigation.navigate(AppRoutes.CreateAccount)}
          >
            <Text style={styles.signupText}>Sign up</Text>
          </TouchableOpacity>
        </View>
      </View>
    </WrapperComponent>
  );
};


export default Welcome;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: color.white,
    padding: scale(20),
  },
  terms: {
    fontSize: scale(12),
    fontFamily: FontConstants.Regular,
    color: color.normalBlack,
    marginTop: scale(8),
  },
  link: {
    fontFamily: FontConstants.SemiBold,
    color: color.normalBlack,
    top: 8,
  },
  button: {
    marginTop: scale(120),
    width: "100%",
  },
  footer: {
    marginTop: "auto",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: scale(30),
  },
  footerText: {
    fontSize: scale(12),
    fontFamily: FontConstants.Regular,
    color: color.normalBlack,
  },
});
