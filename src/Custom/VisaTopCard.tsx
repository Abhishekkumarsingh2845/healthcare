import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { moderateScale } from 'react-native-size-matters';
import { FontConstants } from '../utils/fonts';
import { color } from '../utils/colors';
import { deviceWidth } from '../utils/responsive';

interface VisaTopCardProps {
  flag: React.ReactNode;
  title: string;
  applicationId: string;
  status: string;
  amount?: string;
  dueDate?: string;
}

const VisaTopCard: React.FC<VisaTopCardProps> = ({ 
  flag, title, applicationId, status, amount, dueDate 
}) => {
  return (
    <View style={styles.card}>
      {/* Left Section */}
      <View style={styles.left}>
        {/* Flag + Title */}
        <View style={styles.flagTitleRow}>
          {flag}
          <Text style={styles.title}>{title}</Text>
        </View>

        {/* Sub Info aligned with Title */}
       {/* Sub Info aligned with Title */}
{/* Sub Info aligned */}
<View style={styles.subInfo}>
    
            <View style={{ flexDirection: "row", flexWrap: "nowrap" }}>
    <Text style={styles.appIdLabel}>Application ID: </Text>
    <Text style={styles.appIdValue}>{applicationId}</Text>
  </View>
  {/* Agar Paid hai */}
  {status === "Paid" ? (
    <>

      {/* Due Date */}
      {dueDate ? (
        <Text style={styles.subText}>
          Due Date : <Text style={styles.valueInline}>{dueDate}</Text>
        </Text>
      ) : null}

      {/* Invoice Date */}
      {amount ? (
        <Text style={styles.subText}>
          Invoice Date : <Text style={styles.valueInline}>{amount}</Text>
        </Text>
      ) : null}

      {/* Divider */}
      <View style={styles.divider} />
      {amount ? (
        <View style={styles.row}>
          <Text style={styles.subText}>Amount</Text>
          <Text style={styles.value}>{amount}</Text>
        </View>
      ) : null}
    </>
  ) : (
    <>
      {/* Amount Row */}
      {amount ? (
        <View style={styles.row}>
          <Text style={styles.subText}>Amount</Text>
          <Text style={styles.value}>{amount}</Text>
        </View>
      ) : null}

      {/* Divider */}
      {amount && dueDate ? <View style={styles.divider} /> : null}

      {/* Due Date Row */}
      {dueDate ? (
        <View style={styles.row}>
          <Text style={styles.subText}>Payment Due</Text>
          <Text style={styles.value}>{dueDate}</Text>
        </View>
      ) : null}
    </>
  )}
</View>


      </View>

      {/* Status */}
      <View
  style={[
    styles.status,
    status === "Paid" && { backgroundColor: "#D2FEDE" }, // 👈 Paid ke liye green bg
  ]}
>
  <Text
    style={[
      styles.statusText,
      status === "Paid" && { color: "green" }, // 👈 Paid ke liye green text
    ]}
  >
    {status}
  </Text>
</View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingVertical: 14,
    paddingHorizontal: 16,
    backgroundColor: '#fff',
    gap:10
  },
  left: { flex: 1 },
  flagTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  title: {
    fontSize: moderateScale(15),
    fontFamily: FontConstants.SemiBold,
    color: color.normalBlack,
    marginLeft: 8
  },
  appIdLabel: {
  fontSize: moderateScale(14),
  fontFamily: FontConstants.Regular,
  color: "#555",
},

appIdValue: {
  fontSize: moderateScale(14),
  fontFamily: FontConstants.Regular,
  color: color.normalBlack,
  flexShrink: 0,   // kabhi cut na ho
},

subInfo: {
  marginLeft: 55,
  marginTop: 6,
},

row: {
  flexDirection: 'row',
  justifyContent: 'space-between', // label left, value right
  alignItems: 'center',
  marginTop: 4,
  width: deviceWidth *0.7,  // <- ye add karo
},

value: {
  fontSize: moderateScale(14),
  fontFamily: FontConstants.Medium,
  color: color.normalBlack,
  textAlign: 'right',   // <- ye add karo
  flex: 1,              // <- ensure right alignment
},

subText: {
  fontSize: moderateScale(14),
  fontFamily: FontConstants.Medium,
  color: '#6C757D',
},


divider: {
  height: 1,
  backgroundColor: '#E0E0E0',
  marginVertical: 6,
  width: deviceWidth*0.79,
},

  status: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 14,
    backgroundColor: '#E3F0FF',
    alignSelf: 'flex-start'
  },
  statusText: {
    fontSize: moderateScale(12),
    fontFamily: FontConstants.Medium,
    color: '#263741'
  },
  valueInline: {
  fontSize: moderateScale(14),
  fontFamily: FontConstants.Medium,
  color: color.normalBlack,
}
});

export default VisaTopCard;
