import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
import { FontConstants } from "../../utils/fonts";
import { moderateScale, scale } from "react-native-size-matters";
import CustomHeader from "../../Custom/CustomHeader";
import WrapperComponent from "../../Component/WrapperComponent";

import Flag1 from "../../assets/images/Flag2.svg";
import EmailIcon from "../../assets/images/EmailIcon.svg";
import CallIcon from "../../assets/images/Call.svg";
import WhatsppIcon from "../../assets/images/Whatsapp.svg";
import VisaTopCard from "../../Custom/VisaTopCard";
import CaseManagerCard from "../../Custom/CaseManagerCard";
import DocumentUpload from '../../assets/images/DocumentUpload.svg'
import Right from '../../assets/images/NotificationRight.svg'
import UploadProgress from '../../assets/images/ProgressUpload.svg'
import  PaymentIcon from '../../assets/images/PaymentIcon.svg'
import { deviceWidth } from "../../utils/responsive";


const CaseDetail = () => {
  return (
    <WrapperComponent>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <CustomHeader
          title="Case Details"
          showBackArrow
          titleStyle={{
            fontFamily: FontConstants.SemiBold,
            fontSize: moderateScale(16),
          }}
        />

        {/* Visa Info using VisaTopCard */}
        <VisaTopCard
          flag={<Flag1 width={48} height={25} />}
          title="Tourist Visa"
          applicationId="US2025001"
          status="In Process"
          
        />

        {/* Payment Required */}
 <View style={styles.paymentCard}>
  <View style={styles.paymentHeader}>
    {/* Icon */}
    <PaymentIcon width={28} style={{ marginRight: 12 }} />

    {/* Right Side: Texts */}
    <View style={{ flex: 1 }}>
      {/* Title */}
      <Text style={styles.paymentTitle}>Payment Required</Text>

      {/* Description */}
      <Text style={styles.paymentDesc}>
        Complete payment to proceed with your application
      </Text>

      {/* Price + Button Row */}
      <View style={styles.paymentRow}>
        <Text style={styles.paymentAmount}>$160.00</Text>
        <TouchableOpacity style={styles.payNowBtn}>
          <Text style={styles.payNowText}>Pay Now</Text>
        </TouchableOpacity>
      </View>
    </View>
  </View>
</View>


        {/* Application Progress */}
       
        {/* Application Progress */}
<Text style={styles.sectionTitle}>Application Progress</Text>
<View style={styles.progressContainer}>
  {/* Step 1 */}
  <View style={styles.stepRow}>
    <View style={styles.iconWrapper}>
      <Right width={24} height={24} />
      <View style={styles.verticalLine} />
    </View>
    <View style={styles.stepContent}>
      <View style={styles.stepHeader}>
        <Text style={styles.stepTitle}>Document Verification</Text>
        <Text style={styles.badgeVerified}>Verified</Text>
      </View>
      <Text style={styles.stepDesc}>
        All documents have been verified successfully
      </Text>
    </View>
  </View>

  {/* Step 2 */}
  <View style={styles.stepRow}>
    <View style={styles.iconWrapper}>
      <Right width={24} height={24} />
      <View style={styles.verticalLine} />
    </View>
    <View style={styles.stepContent}>
      <View style={styles.stepHeader}>
        <Text style={styles.stepTitle}>Appointment Booking</Text>
        <Text style={styles.badgeScheduled}>Scheduled</Text>
      </View>
      <Text style={styles.stepDesc}>
        February 15, 2025 at 10:00 AM{"\n"}US Embassy, New Delhi
      </Text>
    </View>
  </View>

  {/* Step 3 */}
  <View style={styles.stepRow}>
    <View style={styles.iconWrapper}>
      <DocumentUpload width={24} height={24} />
      <View style={styles.verticalLineInactive} />
    </View>
    <View style={styles.stepContent}>
      <View style={styles.stepHeader}>
        <Text style={styles.stepTitle}>Document Upload</Text>
        <Text style={styles.badgeInProcess}>In Process</Text>
      </View>
      <Text style={styles.stepDesc}>
        Upload country-specific documents
      </Text>
    </View>
  </View>

  {/* Step 4 */}
  <View style={styles.stepRow}>
    <View style={styles.iconWrapper}>
      <UploadProgress width={24} height={24} />
      <View style={styles.verticalLineInactive} />
    </View>
    <View style={styles.stepContent}>
      <View style={styles.stepHeader}>
        <Text style={styles.stepTitle}>Application Filing</Text>
        <Text style={styles.badgePending}>Pending</Text>
      </View>
      <Text style={styles.stepDesc}>
        Waiting for document upload completion
      </Text>
    </View>
  </View>

  {/* Step 5 (last step, no line) */}
  <View style={styles.stepRow}>
    <View style={styles.iconWrapper}>
      <UploadProgress width={24} height={24} />
      {/* No line in last step */}
    </View>
    <View style={styles.stepContent}>
      <View style={styles.stepHeader}>
        <Text style={styles.stepTitle}>Visa Decision</Text>
        <Text style={styles.badgePending}>Pending</Text>
      </View>
      <Text style={styles.stepDesc}>
        Final decision on visa application
      </Text>
    </View>
  </View>
</View>




        {/* Case Manager using CaseManagerCard */}
        <CaseManagerCard
          image="https://i.pravatar.cc/100"
          name="Sarah Johnson"
          role="Senior Visa Consultant"
          EmailIcon={<EmailIcon width={16} height={16} />}
          CallIcon={<CallIcon width={16} height={16} />}
          WhatsAppIcon={<WhatsppIcon width={16} height={16} />}
          onEmail={() => console.log("Email pressed")}
          onCall={() => console.log("Call pressed")}
          onWhatsApp={() => console.log("WhatsApp pressed")}
        />

        {/* Bottom Buttons */}
        <TouchableOpacity style={styles.primaryBtn}>
          <Text style={styles.primaryBtnText}>Upload Required Documents</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.secondaryBtn}>
          <Text style={styles.secondaryBtnText}>Download Application Copy</Text>
        </TouchableOpacity>
      </ScrollView>
    </WrapperComponent>
  );
};

export default CaseDetail;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 16 },

paymentCard: {
  borderRadius: 10,
  borderWidth: 1,
  borderColor: "#E0E0E0",
  marginBottom: 20,
  backgroundColor: "#fff",
  width: deviceWidth * 0.95,
  paddingHorizontal: 20,
  paddingVertical: 20,
},

paymentHeader: {
  flexDirection: "row",
  alignItems: "flex-start", // icon top align with text block
},

paymentTitle: {
  fontSize: 16,
  fontWeight: "600",
  color: "#000",
},

paymentDesc: {
  fontSize: 14,
  color: "#6B6B6B",
  marginTop: 2,
},

paymentRow: {
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "center",
  marginTop: 10, // desc ke neeche gap
},

paymentAmount: {
  fontSize: 16,
  fontFamily: FontConstants.SemiBold,
  color: "#000",
},

payNowBtn: {
  backgroundColor: "#263741",
  borderRadius: 8,
  paddingVertical: 6,
  paddingHorizontal: 14,
},

payNowText: {
  fontSize: 14,
  color: "#fff",
  fontFamily: FontConstants.Medium,
},

  sectionTitle: {
    fontSize: 15,
    fontFamily: FontConstants.SemiBold,
    marginBottom: 12,
    marginTop: 16,
    color: "#000",
  },
  
iconWrapper: {
  alignItems: "center",
  width: 30,
},

verticalLine: {
  width: 2,
  height: 60,   // <-- FIXED HEIGHT (same distance har step ke beech)
  backgroundColor: "#000", // active steps ke liye dark
  marginTop: 2,
},

verticalLineInactive: {
  width: 2,
  height: 60,   // <-- FIXED HEIGHT
  backgroundColor: "#E0E0E0", // inactive steps ke liye light grey
  marginTop: 2,
},

progressContainer: {
  marginBottom: 20,
},
stepHeader: {
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "center",
},


stepRow: {
  flexDirection: "row",
  alignItems: "flex-start",
  marginBottom: 20,
},



stepContent: {
  flex: 1,
  marginLeft: 12,
},

stepTitle: {
  fontSize: 14,
  fontFamily: FontConstants.Medium,
  color: "#000",
},

stepDesc: {
  fontSize: 13,
  fontFamily: FontConstants.Regular,
  color: "#666",
  marginTop: 2,
},


  badgeVerified: { fontSize: moderateScale(10), fontFamily:FontConstants.Regular, color: "#28a745" ,backgroundColor:'#D2FEDE',paddingHorizontal:20,paddingVertical:8,borderRadius:10},
  badgeScheduled: { fontSize: moderateScale(10), fontFamily:FontConstants.Regular, color: "#032096" ,backgroundColor:'#E3E8FA',paddingHorizontal:20,paddingVertical:8,borderRadius:10},
  badgeInProcess: { fontSize: moderateScale(10), fontFamily:FontConstants.Regular, color: "#263741" ,backgroundColor:'#EEF9FF',paddingHorizontal:20,paddingVertical:8,borderRadius:10},
  badgePending: { fontSize: moderateScale(10), fontFamily:FontConstants.Regular, color: "#997A04" ,backgroundColor:'#FFF6D4',paddingHorizontal:20,paddingVertical:8,borderRadius:10},
  primaryBtn: {
    backgroundColor: "#263741",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 12,
  },
  primaryBtnText: {
    fontSize: 15,
    color: "#fff",
    fontFamily: FontConstants.SemiBold,
  },
  secondaryBtn: {
    borderWidth: 1,
    borderColor: "#000",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 40,
  },
  secondaryBtnText: {
    fontSize: 15,
    color: "#000",
    fontFamily: FontConstants.SemiBold,
  },
});
