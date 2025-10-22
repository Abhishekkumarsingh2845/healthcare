import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { moderateScale, scale } from "react-native-size-matters";
import { FontConstants } from "../utils/fonts";

// ✅ SVGs tumhare assets folder se import karna
import Accepted from "../assets/images/Right.svg";
import Rejected from "../assets/images/Cross.svg";
import UnderReview from "../assets/images/YelllowClock.svg";
import ViewIcon from "../assets/images/Eye.svg";

type Props = {
  title: string;
  status: "Accepted" | "Rejected" | "Under Review" | "Not Uploaded";
  subtitle: string;
  fileName?: string | null;
  onUploadPress: () => void;
  showFeedback:boolean
};

const DocumentCard = ({
  title,
  status,
  subtitle,
  fileName,
  onUploadPress,
  showFeedback
}: Props) => {
  const getStatusColor = () => {
    switch (status) {
      case "Accepted":
        return "#263741"; // green
      case "Rejected":
       return "#263741"; // red
      case "Under Review":
         return "#263741"; // orange
      default:
        return "#263741";; // grey
    }
  };

  const renderStatusIcon = () => {
    switch (status) {
      case "Accepted":
        return <Accepted width={20} height={20} />;
      case "Rejected":
        return <Rejected width={20} height={20} />;
      case "Under Review":
        return <UnderReview width={20} height={20} />;
      default:
        return null;
    }
  };

  return (
    <View
      style={[
        styles.card,
        status === "Not Uploaded" && { borderStyle: "dashed" },
      ]}
    >
      <View style={styles.rowBetween}> 
        <Text style={styles.cardTitle}>{title}</Text>
        <View style={styles.row}>
          {renderStatusIcon()}
          {status !== "Not Uploaded" && (
            <ViewIcon width={20} height={20} style={{ marginLeft: 8 }} />
          )}
        </View>
      </View>

      <Text style={[styles.cardStatus, { color: getStatusColor() }]}>
        Status : {status}
      </Text>
      <Text style={styles.cardSubtitle}>{subtitle}</Text>

      {fileName && <Text style={styles.fileName}>{fileName}</Text>}
    {showFeedback && <TouchableOpacity><Text style={{fontFamily:FontConstants.SemiBold,fontSize:scale(12), textDecorationLine: 'underline',}}>View feedBack</Text></TouchableOpacity>}

      {(status === "Rejected" || status === "Not Uploaded") && (
        <TouchableOpacity style={styles.uploadBtn} onPress={onUploadPress}>
          <Text style={styles.uploadBtnText}>
            {status === "Rejected" ? "Resubmit Document" : "Upload Document"}
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

export default DocumentCard;

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
  },
  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  cardTitle: {
    fontFamily: FontConstants.Medium,
    fontSize:moderateScale(16),
    marginBottom: 6,
  },
  cardStatus: {
    fontSize: moderateScale(14),
    marginBottom: 4,
  },
  cardSubtitle: {
    fontSize: moderateScale(12),
     fontFamily: FontConstants.Regular,
    color: "#666",
    marginBottom: 6,
  },
  fileName: {
   fontSize: moderateScale(12),
     fontFamily: FontConstants.Regular,
    color: "#000",
    marginBottom: 8,
  },
  uploadBtn: {
    backgroundColor: "#1F2937",
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
  },
  uploadBtnText: {
    color: "#fff",
    fontFamily: FontConstants.Medium,
  },
});
