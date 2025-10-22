import { StyleSheet, Text, View, Image, Switch, TouchableOpacity } from "react-native";
import React, { useState } from "react";

import RightArrow from "../../assets/images/rightArrow.svg";
import Profile from "../../assets/images/Profile.svg";
import Terms from "../../assets/images/About.svg";
import Logout from "../../assets/images/Logout.svg";
import About from "../../assets/images/Helpo.svg";
import Privacy from "../../assets/images/PrivacyPolicy.svg";
import { FontConstants } from "../../utils/fonts";
import { color } from "../../utils/colors";
import NotificationIcon from '../../assets/images/Notification.svg'
import WrapperComponent from "../../Component/WrapperComponent";
import CustomHeader from "../../Custom/CustomHeader";
import { moderateScale } from "react-native-size-matters";
import { useNavigation } from "@react-navigation/native";
import { AppRoutes } from "../../Navigation/AppRoutes";
import AlertBox from "../../Custom/AlertBox";

 // 👈 apne colors file se
 // 👈 apne fonts file se

const Account = () => {
  const [isEnabled, setIsEnabled] = useState(false);
  const navigation=useNavigation()
  const [logoutVisible, setLogoutVisible] = useState(false);

  return (
    <WrapperComponent>
    <View style={styles.container}>
      {/* Header */}
     <CustomHeader title="Account"
     showBackArrow
    titleStyle={{fontFamily:FontConstants.SemiBold,fontSize:moderateScale(16)}}/>

      {/* Profile Section */}
      <View style={styles.profileContainer}>
        <Profile width={60} height={60} />
        <View style={{ marginLeft: 12 }}>
          <Text style={styles.profileName}>Ehsanul Hoque</Text>
          <Text style={styles.profileEmail}>ehsanulhoque@gmail.com</Text>
        </View>
      </View>

      {/* Notification Row */}
      <View style={styles.row}>
        <View style={{flexDirection:'row',alignItems:'center',justifyContent:'center'}}><NotificationIcon/>
        <Text style={styles.rowText}>Push Notifications</Text></View>
        
        <Switch
          value={isEnabled}
          onValueChange={() => setIsEnabled(!isEnabled)}
          trackColor={{ false: "#E5E7EB", true: color.primary }}
          thumbColor={"#fff"}
        />
      </View>

      {/* Section Title */}
      <Text style={styles.sectionTitle}>About</Text>

      {/* Terms & Condition */}
      <TouchableOpacity style={styles.row} onPress={()=>navigation.navigate(AppRoutes.Terms)}>
        <View style={styles.leftContainer}>
          <Terms width={40} height={40} />
          <Text style={styles.rowText}>Terms & Condition</Text>
        </View>
        <RightArrow width={16} height={16} />
      </TouchableOpacity>

      {/* Privacy & Policy */}
      <TouchableOpacity style={styles.row} onPress={()=>navigation.navigate(AppRoutes.Privacy)}>
        <View style={styles.leftContainer}>
          <Privacy width={40} height={40} />
          <Text style={styles.rowText}>Privacy & Policy</Text>
        </View>
        <RightArrow width={16} height={16} />
      </TouchableOpacity>

      {/* About Evisa */}
      <TouchableOpacity style={styles.row} onPress={()=>navigation.navigate(AppRoutes.About)}>
        <View style={styles.leftContainer}>
          <About width={40} height={40} />
          <Text style={styles.rowText}>About Evisa</Text>
        </View>
        <RightArrow width={16} height={16} />
      </TouchableOpacity>

      {/* Logout */}
      <TouchableOpacity 
  style={[styles.row, { marginTop: 15 }]}
  onPress={() => setLogoutVisible(true)}   // 👈 ye add karo
>
  <View style={styles.leftContainer}>
    <Logout width={40} height={40} />
    <Text style={[styles.rowText, { color: "red" }]}>Logout</Text>
  </View>
  <RightArrow width={16} height={16} />
</TouchableOpacity>

    </View>
    <AlertBox
  visible={logoutVisible}
  title="Logout"
  message="Are you sure you want to logout?"
  title2="Logout"
  onCancel={() => setLogoutVisible(false)}
  onConfirm={() => {
    setLogoutVisible(false);
    // 👇 yaha apna logout logic likho (e.g. navigation reset, token clear)
    navigation.reset({
      index: 0,
      routes: [{ name: AppRoutes.Welcome }],
    });
  }}
/>
    </WrapperComponent>
  );
};

export default Account;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  headerTitle: {
    fontFamily: FontConstants.SemiBold,
    fontSize: 18,
    textAlign: "center",
    marginBottom: 20,
    color: color.normalBlack,
  },
  profileContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 30,
  },
  profileName: {
    fontSize: moderateScale(18),
    fontFamily: FontConstants.Medium,
    color: color.normalBlack,
  },
  profileEmail: {
    fontSize: 14,
    color: "#6B7280",
    marginTop: 2,
  },
  sectionTitle: {
    fontSize: 14,
    fontFamily: FontConstants.Medium,
    color: "#9CA3AF",
    marginVertical: 10,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 14,
    borderBottomWidth: 0.5,
    borderBottomColor: "#E5E7EB",
  },
  leftContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  rowText: {
    marginLeft: 10,
    fontSize: moderateScale(16),
    fontFamily: FontConstants.Medium,
    color: color.normalBlack,
  },
});
