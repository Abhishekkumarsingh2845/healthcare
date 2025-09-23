import { StyleSheet, Text, View, ScrollView, TouchableOpacity } from "react-native";
import React from "react";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons"; // ya react-native-vector-icons/Ionicons use kar sakte ho
import { color } from "../../utils/colors";
import { FontConstants } from "../../utils/fonts";
import Typography from "../../Component/Typography";
import { scale, moderateVerticalScale, moderateScale } from "react-native-size-matters";
import CustomHeader from "../../Custom/CustomHeader";
import WrapperComponent from "../../Component/WrapperComponent";

const Privacy = ({ navigation }) => {
  const insets = useSafeAreaInsets();

  return (
    <WrapperComponent>
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <CustomHeader title='Privacy & Policy'
      titleStyle={{fontFamily:FontConstants.SemiBold,fontSize:moderateScale(16)}}
      showBackArrow/>

      {/* Scrollable Content */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <Typography
          content="eVisaPro is a fast-growing name in online and offline visa services, based in Dubai, UAE. Whether you’re applying for a Schengen visa from Dubai, visiting the UK, USA, Canada, New Zealand, or any destination around the world, we’ve got you covered — from selecting the right visa type to form filling, document checks, and submission."
          fontSize={moderateVerticalScale(13)}
          fontFamily={FontConstants.Regular}
          color='#6C757D'
          style={styles.body}
        />

        <Typography
          content="Let us handle the process — while you plan the trip of a lifetime."
          fontSize={moderateVerticalScale(13)}
          fontFamily={FontConstants.Regular}
          color={color.normalBlack}
          style={styles.body}
        />

        <Typography
          content="Popular Visit Visa Destinations"
          fontSize={moderateVerticalScale(14)}
          fontFamily={FontConstants.SemiBold}
           color='#6C757D'
          style={[styles.body, { marginTop: 10 }]}
        />

        <Typography
          content="At eVisaPro, we offer comprehensive and global visa services in Dubai. From European countries to Far East, and Asia, our visa agents are experts in visit visas processing for almost all countries in the world. We keep our team updated on the latest tourism rules, visa policies, and legal tourist visa requirements of each destination."
          fontSize={moderateVerticalScale(13)}
          fontFamily={FontConstants.Regular}
         color='#6C757D'
          style={styles.body}
        />

        <Typography
          content="Doing it on your own is possible, but it can be confusing and time-consuming. A small mistake can lead to rejection. Using a visa consultant like eVisaPro can save you time and reduce the chances of error. We handle the paperwork, appointment booking, and application submission tasks with care."
          fontSize={moderateVerticalScale(13)}
          fontFamily={FontConstants.Regular}
           color='#6C757D'
          style={styles.body}
        />
         <Typography
          content="Doing it on your own is possible, but it can be confusing and time-consuming. A small mistake can lead to rejection. Using a visa consultant like eVisaPro can save you time and reduce the chances of error. We handle the paperwork, appointment booking, and application submission tasks with care."
          fontSize={moderateVerticalScale(13)}
          fontFamily={FontConstants.Regular}
           color='#6C757D'
          style={styles.body}
        />
      </ScrollView>
    </View>
    </WrapperComponent>
  );
};

export default Privacy;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: color.white,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#E0E0E0",
    justifyContent: "space-between",
  },
  headerTitle: {
    fontSize: scale(15),
    fontFamily: FontConstants.SemiBold,
    color: color.normalBlack,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 30,
  },
  body: {
    marginBottom: 12,
    lineHeight: moderateVerticalScale(20),
    textAlign: "justify",
  },
});
