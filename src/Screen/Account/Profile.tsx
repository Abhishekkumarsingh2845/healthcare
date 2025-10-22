import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
} from "react-native";
import { moderateScale, scale } from "react-native-size-matters";
import ProficPic from "../../assets/images/ProfilePicEdit.svg"; 
import CustomTextInput from "../../Custom/CustomTextInput";
import { color } from "../../utils/colors";
import { FontConstants } from "../../utils/fonts";
import { scaleToDeviceHeight, scaleToDeviceWidth } from "../../utils/responsive";
import DropDownIcon from "../../assets/images/Dropdown.svg";
import ProfileIcon from "../../assets/images/Profile.svg";
import WrapperComponent from "../../Component/WrapperComponent";
import CustomHeader from "../../Custom/CustomHeader";

const Profile = () => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  return (
    <WrapperComponent>
    <View style={styles.container}>
      {/* Header */}
      <CustomHeader title='Profile' titleStyle={{fontFamily:FontConstants.SemiBold,fontSize:moderateScale(16)}}
      showBackArrow/>

      {/* Profile Image */}
      <View style={styles.imageContainer}>
        <View style={styles.profileWrapper}>
          <ProfileIcon width={100} height={100} />
        </View>
        <TouchableOpacity style={styles.editIcon}>
          <ProficPic width={28} height={28} />
        </TouchableOpacity>
      </View>

      {/* Input Fields */}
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

      {/* Phone Number */}
      <Text style={styles.label}>Phone Number</Text>
      <View style={styles.phoneRow}>
        {/* Country Code */}
        <TouchableOpacity style={styles.countryContainer}>
          <Text style={styles.countryCode}>+91</Text>
          <DropDownIcon />
        </TouchableOpacity>

        {/* Phone Input */}
        <TextInput
          style={styles.phoneInput}
          placeholder="Enter your phone number"
          placeholderTextColor="#999"
          keyboardType="phone-pad"
          value={phone}
          onChangeText={setPhone}
        />
      </View>

      {/* Upload Button */}
      <TouchableOpacity style={styles.uploadButton}>
        <Text style={styles.uploadButtonText}>Upload Profile</Text>
      </TouchableOpacity>
    </View>
    </WrapperComponent>
  );
};

export default Profile;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: color.white,
    paddingHorizontal: scale(20),
    paddingTop: scale(20),
  },
  headerTitle: {
    fontFamily: FontConstants.SemiBold,
    fontSize: scale(16),
    textAlign: "center",
    marginBottom: scale(20),
    color: color.normalBlack,
  },
  label: {
    fontSize: scale(13),
    fontFamily: FontConstants.Medium,
    color: color.normalBlack,
    marginBottom: scale(6),
  },
  imageContainer: {
    alignItems: "center",
    marginBottom: scale(25),
  },
  profileWrapper: {
    width: scale(100),
    height: scale(100),
    borderRadius: scale(45),
  
    justifyContent: "center",
    alignItems: "center",
  },
  editIcon: {
    position: "absolute",
    bottom: 0,
    right: scale(120),
    backgroundColor: color.white,
    borderRadius: scale(20),
    padding: scale(4),
    elevation: 3,
  },
  phoneRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: scaleToDeviceHeight(18),
    gap: 12,
    
  },
  countryContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#EAEAEA",
    backgroundColor: "#fff",
    height: scaleToDeviceHeight(58),
    width: scaleToDeviceWidth(80),
    borderRadius: scaleToDeviceWidth(12),
    
    gap: 4,
  },
  countryCode: {
    fontSize: moderateScale(14),
    fontFamily: FontConstants.Medium,
    color: "#667085",
  },
  phoneInput: {
    flex: 1,
    height: scaleToDeviceHeight(58),
    borderWidth: 1,
    borderColor: "#EAEAEA",
    paddingHorizontal: scale(12),

    backgroundColor: "#fff",
    borderRadius: scaleToDeviceWidth(12),
    fontSize: moderateScale(16),
    color: color.lightBlack,
    fontFamily: FontConstants.Regular,
  },
  uploadButton: {
    backgroundColor: "#1F2937",
    borderRadius: scale(10),
    paddingVertical: scale(12),
    alignItems: "center",
    marginTop: scale(20),
  },
  uploadButtonText: {
    color: color.white,
    fontFamily: FontConstants.Medium,
    fontSize: scale(15),
  },
});
