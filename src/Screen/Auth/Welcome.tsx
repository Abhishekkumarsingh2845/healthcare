import React, { useState } from "react";
import { View, TouchableOpacity, StyleSheet, Text } from "react-native";
import { moderateScale, moderateVerticalScale, scale } from "react-native-size-matters";
import CustomTextInput from "../../Custom/CustomTextInput";
import CustomHeader from "../../Custom/CustomHeader";
import CustomButton from "../../Component/CustomBottom";
import { color } from "../../utils/colors";
import { FontConstants } from "../../utils/fonts";
import WrapperComponent from "../../Component/WrapperComponent";
import { AppRoutes } from "../../Navigation/AppRoutes";
import { useNavigation } from "@react-navigation/native";


const Welcome = ({ navigation }: any) => {
  const [email, setEmail] = useState("");
 


  return (
    <WrapperComponent>
    <View style={styles.container}>
      {/* Header */}
      <CustomHeader
        title="Welcome back!"
        subtitle="Enter your email to receive an OTP"
        titleStyle={{fontFamily:FontConstants.SemiBold,fontSize:moderateVerticalScale(24)}}
        showsubTitle
        subtitleStyle={{fontFamily:FontConstants.Regular,fontSize:moderateScale(16)}}
       
      />
<View style={{marginTop:40}}>
      {/* Input */}
      <CustomTextInput
        label="Email"
        placeholder="Enter your email Address"
        value={email}
        onChangeText={setEmail}
      />


      {/* Terms */}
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

      {/* Button */}
      <CustomButton
        title="Continue"
        OnButtonPress={() => {
         navigation.navigate(AppRoutes.VerifyAccount)
        }}
        backgroundColor={color.buttonColor}
        customStyle={styles.button}
      />
     

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>Didn’t have an account? </Text>
        <TouchableOpacity onPress={() => navigation.navigate(AppRoutes.CreateAccount)}>
          <Text style={{fontFamily: FontConstants.SemiBold,
    color: color.normalBlack,}}>Sign up</Text>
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
    top:8
    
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
