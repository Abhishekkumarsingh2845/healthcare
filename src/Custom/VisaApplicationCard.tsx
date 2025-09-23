import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { FontConstants } from '../utils/fonts';
import { moderateScale } from 'react-native-size-matters';
import { deviceWidth } from '../utils/responsive';
import { color } from '../utils/colors';

interface VisaApplicationCardProps {
  flag: React.ReactNode;
  title: string;
  status: 'In Process' | 'Pending' | 'Approved' | 'Rejected' | 'Paid';
  applicationId: string;
  date: string;
  steps?: number;       // application ke liye
  amount?: string;      // payments ke liye
  invoiceDate?: string; // payments ke liye
  variant: 'application' | 'payment';
   onTitle?:()=>void;
}

const VisaApplicationCard: React.FC<VisaApplicationCardProps> = ({
  flag,
  title,
  status,
  applicationId,
  date,
  steps,
  amount,
  invoiceDate,
  variant,
  onTitle
}) => {
  const statusColor: Record<VisaApplicationCardProps['status'], string> = {
    "In Process": "#E3F0FF",
    "Pending": "#FFF3CD",
    "Approved": "#D4EDDA",
    "Rejected": "#F8D7DA",
    "Paid": "#D4EDDA",
  };

  const statusTextColor: Record<VisaApplicationCardProps['status'], string> = {
    "In Process": "#263741",
    "Pending": "#856404",
    "Approved": "#155724",
    "Rejected": "#721C24",
    "Paid": "#155724",
  };

  return (
    <View style={styles.card}>
      {/* Header */}
      <View style={styles.header}>
        {/* Left side: Flag + Info */}
        <View style={styles.leftBlock}>
          <View style={styles.flagContainer}>{flag}</View>
          <View style={styles.textBlock}>
            <TouchableOpacity onPress={onTitle}>
            <Text style={styles.title}>{title}</Text>
            </TouchableOpacity>
            <Text style={styles.appId}>
              Application ID: <Text style={styles.appIdValue}>{applicationId}</Text>
            </Text>

            {/* Application variant */}
            {variant === 'application' && steps !== undefined && (
              <>
                <View style={styles.progressRow}>
                  <Text style={styles.progressLabel}>Progress</Text>
                  <Text style={styles.progressSteps}>{steps}/5 steps</Text>
                </View>
                <View style={styles.progressContainer}>
                  <View style={[styles.progressBar, { width: `${(steps / 5) * 100}%` }]} />
                </View>
                <Text style={styles.date}>
                  Submitted: <Text style={styles.date1}>{date}</Text>
                </Text>
              </>
            )}

            {/* Payment variant */}
{variant === 'payment' && amount && (
  <View style={{marginTop: 4}}>
    {/* Amount */}
    <Text style={styles.amount}>{amount}</Text>

    {/* Divider */}
    <View style={styles.divider} />

    {/* Dates */}
    <Text style={styles.date}>
      Due Date: <Text style={styles.date1}>{date}</Text>
    </Text>

    {invoiceDate && (
      <Text style={styles.date}>
        Invoice Date: <Text style={styles.date1}>{invoiceDate}</Text>
      </Text>
    )}
  </View>
)}

          </View>
        </View>

        {/* Right side: Status */}
        <View style={[styles.statusContainer, { backgroundColor: statusColor[status] }]}>
          <Text style={[styles.statusText, { color: statusTextColor[status] }]}>{status}</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 10,
    padding: 16,
    marginVertical: 8,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#E0E0E0",
  },
  divider: {
  height: 1,
  backgroundColor: '#E0E0E0',
  marginVertical: 6,
   width: '100%', // thoda gap upar niche
},

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 10,
  },
  date1: {
    fontSize: moderateScale(12),
    fontFamily: FontConstants.Regular,
    color: color.normalBlack,
  },
  leftBlock: {
    flexDirection: "row",
    alignItems: "flex-start",
    flex: 1,
  },
  flagContainer: {
    width: moderateScale(48),
    height: moderateScale(25),
    marginRight: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  textBlock: {
    flex: 1,
  },
  title: {
    fontFamily: FontConstants.Medium,
    fontSize: moderateScale(16),
    color: color.normalBlack,
    marginBottom: 2,
  },
  appIdValue: {
    fontSize: moderateScale(14),
    color: color.normalBlack,
    fontFamily: FontConstants.Regular,
  },
  appId: {
    fontSize: moderateScale(14),
    fontFamily: FontConstants.Regular,
    color: "#555",
    marginBottom: 2,
  },
  date: {
    fontSize: moderateScale(12),
    fontFamily: FontConstants.Regular,
    color: '#6C757D',
  },
  statusContainer: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 14,
  },
  statusText: {
    fontSize: moderateScale(12),
    fontFamily: FontConstants.Regular,
  },
  progressRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 4,
    width: deviceWidth * 0.7,
  },
  progressLabel: {
    fontSize: moderateScale(12),
    fontFamily: FontConstants.Regular,
    color: '#6C757D',
  },
  progressSteps: {
    fontSize: moderateScale(12),
    fontFamily: FontConstants.Regular,
    color: '#6C757D',
  },
  progressContainer: {
    height: 10,
    borderWidth: 1,
    width: deviceWidth * 0.7,
    borderColor: '#C4C8CB',
    borderRadius: 10,
    marginBottom: 4,
  },
  progressBar: {
    height: 8,
    backgroundColor: "#263741",
    borderRadius: 6,
  },
  amount: {
    fontSize: moderateScale(16),
    fontFamily: FontConstants.Medium,
    color: color.normalBlack,
    marginBottom: 4,
  },
});

export default VisaApplicationCard;
