import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
} from "react-native";
import { moderateScale, scale } from "react-native-size-matters";
import { color } from "../../utils/colors";
import { FontConstants } from "../../utils/fonts";
import CustomTextInput from "../../Custom/CustomTextInput";
import WrapperComponent from "../../Component/WrapperComponent";
import CustomHeader from "../../Custom/CustomHeader";
import DropDownicon from '../../assets/images/Dropdown.svg'
import { scaleToDeviceHeight, scaleToDeviceWidth } from "../../utils/responsive";
import CustomButton from "../../Component/CustomBottom";


const CreateApplication = () => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [destination, setDestination] = useState("");
  const [travelDate, setTravelDate] = useState("");

  return (
    <WrapperComponent>
        <CustomHeader title='Application' showBackArrow
        titleStyle={{
                             fontFamily: FontConstants.SemiBold,
                             fontSize: moderateScale(16),
                           }}/>
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: 40 }}
      showsVerticalScrollIndicator={false}
    >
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
        placeholder="Enter your email Address"
        value={email}
        onChangeText={setEmail}
      />

      {/* Phone Number */}
      {/* Phone Number */}
{/* Phone Number */}
<Text style={styles.label}>Mobile Number</Text>
<View style={styles.phoneRow}>
  {/* Country Code */}
  <TouchableOpacity style={styles.countryContainer}>
    <Text style={styles.countryCode}>+91</Text>
    <DropDownicon  style={{alignSelf:'center'}} />
   
  </TouchableOpacity>

  {/* Phone Input */}
  <TextInput
    style={styles.phoneInput}
    placeholder="Enter Your Phone Number"
    
    keyboardType="phone-pad"
    value={phone}
    onChangeText={setPhone}
  />
</View>



      {/* Preferred Travel Destination */}
      <CustomTextInput
        label="Preferred Travel Destination"
        placeholder="Select Travel destination"
        value={destination}
        onChangeText={setDestination}
      />

      {/* Preferred Travel Date */}
      <CustomTextInput
        label="Preferred Travel Date"
        placeholder="mm/dd/yyyy"
        value={travelDate}
        onChangeText={setTravelDate}
      />

      {/* Submit Button */}
      <CustomButton title="Submit Application"
      customStyle={{backgroundColor:color.buttonColor,
        height:moderateScale(56),
        top:20
      }}/>
    </ScrollView>
    </WrapperComponent>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: scale(16),
    backgroundColor: "#fff",
  },
  label: {
    fontSize: scale(13),
    fontFamily: FontConstants.Medium,
    color: color.normalBlack,
    marginBottom: scale(6),
  },
  phoneRow: {
  flexDirection: "row",
  alignItems: "center",
  marginBottom: scaleToDeviceHeight(18),
  gap: 12, // ✅ dono ke beech gap
  
},

countryContainer: {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "center",


borderWidth:1,
borderColor:'#EAEAEA',
  backgroundColor: "#fff",
  height: scaleToDeviceHeight(48),
  width: scaleToDeviceWidth(80), // ✅ fixed width alag box ke liye
  borderRadius: scaleToDeviceWidth(12), // ✅ full rounded box
},

countryCode: {
  fontSize: moderateScale(16),
  fontFamily: FontConstants.Medium,
  color: '#667085',
 right:moderateScale(4),


},
dropdownIcon: {
  fontSize: moderateScale(12),
  
  marginLeft: scaleToDeviceWidth(4),
},

phoneInput: {
  flex: 1,
  height: scaleToDeviceHeight(48),

borderWidth:1,
borderColor:'#EAEAEA',
  paddingHorizontal: scaleToDeviceWidth(20),
  backgroundColor: "#fff",
  borderRadius: scaleToDeviceWidth(12), // ✅ full rounded box
  fontSize: moderateScale(14),
  color: color.lightBlack,
  fontFamily: FontConstants.Regular,
},


  submitBtn: {
    marginTop: scale(10),
    backgroundColor: "#263741",
    paddingVertical: scale(14),
    borderRadius: scale(8),
    alignItems: "center",
  },
  submitText: {
    fontSize: scale(15),
    fontFamily: FontConstants.Medium,
    color: "#fff",
  },
});

export default CreateApplication;
