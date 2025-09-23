import React, { useState } from "react";
import { View, StyleSheet, TouchableOpacity, Text } from "react-native";

import { moderateScale, scale, verticalScale } from "react-native-size-matters";
import { useNavigation } from "@react-navigation/native";
import CustomHeader from "../../Custom/CustomHeader";
import CustomTextInput from "../../Custom/CustomTextInput";
import CustomButton from "../../Component/CustomBottom";
import { color } from "../../utils/colors";
import { FontConstants } from "../../utils/fonts";
import WrapperComponent from "../../Component/WrapperComponent";
import { AppRoutes } from "../../Navigation/AppRoutes";

const CreateAccount = () => {
  const navigation = useNavigation<any>();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  return (
    <WrapperComponent>
    <View style={styles.container}>
      {/* Header */}
      <CustomHeader
        title="Create Account"
        subtitle="Start your visa application journey"
        subtitleStyle={{fontFamily:FontConstants.Regular,fontSize:moderateScale(14)}}
        showsubTitle
        titleStyle={{fontFamily:FontConstants.Medium,fontSize:moderateScale(24)}}
      
      />

      {/* Inputs */}
      <CustomTextInput
        label="Full Name"
        placeholder="Enter your full name"
        value={fullName}
        onChangeText={setFullName}
      />

      <CustomTextInput
        label="Email"
        placeholder="Enter your email Address"
        value={email}
        onChangeText={setEmail}
      />

      <CustomTextInput
        label="Phone Number"
        placeholder="Enter your phone number"
        value={phone}
        onChangeText={setPhone}
      />

      {/* Button */}
      <CustomButton
        title="Continue"
      OnButtonPress={() => 
    navigation.navigate(AppRoutes.VerifyAccount, { fromCreateAccount: true }) // ✅ param pass kiya
  }
        backgroundColor={color.buttonColor}
        customStyle={{ marginTop: verticalScale(80) }}
      />

      {/* Bottom Text */}
      <View style={styles.bottomText}>
        <Text style={styles.accountText}>Already have an account? </Text>
        <TouchableOpacity onPress={() => navigation.navigate(AppRoutes.Welcome)}>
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
    padding:15
   
  },
  bottomText: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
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
});
