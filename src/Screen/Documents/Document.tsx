import React, { useState } from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";

// icons
import CanadaFlag from "../../assets/images/Flag2.svg";
import DocumentCard from "../../Custom/DocumentCard";
import UploadModal from "../../Custom/UploadModal";
import { FontConstants } from "../../utils/fonts";
import { moderateScale, scale } from "react-native-size-matters";
import WrapperComponent from "../../Component/WrapperComponent";
import CustomHeader from "../../Custom/CustomHeader";

const Document = () => {
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedDoc, setSelectedDoc] = useState<any>(null);

  const documents = [
    {
      id: "1",
      title: "Passport",
      status: "Accepted",
      subtitle: "Verified by immigration officer - Jan 15, 2025",
      file: "passport_copy.pdf",
    },
    {
      id: "2",
      title: "Photo ID",
      status: "Under Review",
      subtitle: "Submitted for verification - Jan 14, 2025",
      file: "photo_id.jpg",
    },
    {
      id: "3",
      title: "Bank Statement",
      status: "Rejected",
      subtitle: "Document unclear – please resubmit",
      file: "bank_statement.pdf",
     showFeedback: true,
    },
    {
      id: "4",
      title: "Travel Insurance",
      status: "Not Uploaded",
      subtitle: "Upload required for application completion",
      file: null,
    },
    {
      id: "5",
      title: "Employment Letter",
      status: "Not Uploaded",
      subtitle: "Upload required for application completion",
      file: null,
    },
  ];

  return (
    <WrapperComponent>
    <View style={styles.container}>
      {/* Header */}
    <CustomHeader title='Document Status' showBackArrow titleStyle={{fontFamily:FontConstants.SemiBold,fontSize:moderateScale(16)}}/>

      {/* Top Info */}
      {/* Top Info */}
<View style={styles.topInfo}>
  <CanadaFlag width={48} height={26}  />
  <View>
    <Text style={styles.workVisa}>Work Visa</Text>
   
  </View>
</View>

 <Text style={styles.appId}>Application ID: US2025001</Text>

      {/* Verification Progress */}
      <View style={styles.progressWrapper}>
        
        <Text style={styles.progressLabel}>Document Verification</Text>
        <Text style={styles.progressSteps}>3/5 steps</Text>
      </View>

      {/* Custom Progress Bar */}
      <View style={styles.progressBar}>
        <View style={styles.progressFill} />
      </View>

      <Text style={styles.updatedText}>Last updated: 2 minutes ago</Text>

      <View style={styles.divider} />

      {/* Required Documents */}
      <Text style={styles.sectionHeader}>Required Documents</Text>

      <FlatList
        data={documents}
        keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false} 
        renderItem={({ item }) => (
          <DocumentCard
            title={item.title}
            status={item.status as any}
            subtitle={item.subtitle}
            fileName={item.file}
            onUploadPress={() => {
              setSelectedDoc(item);
              setModalVisible(true);
            
            }}
             showFeedback={item.showFeedback || false} 
          
            
          />
        )}
      />

      {/* Upload Modal */}
      <UploadModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        documentName={selectedDoc?.title}
      />
    </View>
    </WrapperComponent>
  );
};

export default Document;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: scale(15) },

  mainHeader: {
    fontFamily: FontConstants.SemiBold,
    fontSize: 16,
    marginBottom: 14,
    textAlign: "center",
  },

topInfo: {
  flexDirection: "row",   // ek line me
  alignItems: "center",   // vertically center
  marginBottom: 12,
  gap:8
},
workVisa: {
  fontFamily: FontConstants.Medium,
  fontSize: moderateScale(16),
  color: "#000",
  marginBottom: 2,
},
appId: {
  fontSize: moderateScale(14),
  color: "#555",
  fontFamily: FontConstants.Regular,
},



  progressWrapper: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 6,
  },
  progressLabel: {
    fontFamily: FontConstants.Medium,
    fontSize: moderateScale(14),
    color: "#111",
  },
  progressSteps: {
    fontSize: moderateScale(14),
    color: "#555",
  },

  progressBar: {
    height: 6,
    width: "100%",
    backgroundColor: "#E5E7EB",
    borderRadius: 3,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    width: "60%", // 3/5 steps = 60%
    backgroundColor: "#1F2937",
  },

  updatedText: {
    fontSize: moderateScale(14),
    color: "#666",
    marginTop: 4,
  },
  divider: {
    height: 1,
    backgroundColor: "#E5E7EB",
    marginVertical: 14,
  },
  sectionHeader: {
    fontFamily: FontConstants.SemiBold,
    fontSize: moderateScale(16),
    marginBottom: 12,
  },
});
