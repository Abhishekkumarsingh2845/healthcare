import React, { useState } from "react";
import { View, StyleSheet, Text, TouchableOpacity } from "react-native";

import { moderateScale, scale, verticalScale } from "react-native-size-matters";
import { useNavigation } from "@react-navigation/native";
import CustomHeader from "../../Custom/CustomHeader";
import CustomTextInput from "../../Custom/CustomTextInput";
import CustomButton from "../../Component/CustomBottom";
import { color } from "../../utils/colors";
import { FontConstants } from "../../utils/fonts";
import WrapperComponent from "../../Component/WrapperComponent";
import { AppRoutes } from "../../Navigation/AppRoutes";

const TravelInfo = () => {
  const navigation = useNavigation<any>();

  const [destination, setDestination] = useState("");
  const [travelDate, setTravelDate] = useState("");

  return (
    <WrapperComponent>
    <View style={styles.container}>
      {/* Header */}
      <CustomHeader
        title="Create Account"
        subtitle="Share your Travel Info"
        showsubTitle
        titleStyle={{fontFamily:FontConstants.SemiBold,fontSize:moderateScale(24)}}
        subtitleStyle={{fontFamily:FontConstants.Medium,fontSize:moderateScale(16)}}
 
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
        value={travelDate}
        onChangeText={setTravelDate}
      />

      {/* Button */}
      <CustomButton
        title="Signup"
        OnButtonPress={() => navigation.navigate(AppRoutes.Notification)}
        backgroundColor={color.buttonColor}
        customStyle={{ marginTop: verticalScale(90) }}
      />

      {/* Bottom Text */}
      <View style={styles.bottomText}>
        <Text style={styles.accountText}>Already have an account? </Text>
        <TouchableOpacity onPress={() => navigation.navigate("Login")}>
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
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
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
