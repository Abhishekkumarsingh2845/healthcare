import React, { useState } from "react";
import {
  View,
  Text,
  Modal,
  StyleSheet,
  TouchableOpacity,
  Image,
  Animated,
  Dimensions,
} from "react-native";
import { FontConstants } from "../utils/fonts";
import { moderateScale, scale } from "react-native-size-matters";

// SVG
import UploadIcon from "../assets/images/ImageUpload.svg";
import DeleteIcon from "../assets/images/Trash.svg";
import { deviceWidth } from "../utils/responsive";
import Vector from '../assets/images/Vector.svg'

const { height } = Dimensions.get("window");

type Props = {
  visible: boolean;
  onClose: () => void;
  documentName: string;
};

const UploadModal = ({ visible, onClose, documentName }: Props) => {
  const [fileUri, setFileUri] = useState<string | null>(null);
  const [slideAnim] = useState(new Animated.Value(height));

  React.useEffect(() => {
    if (visible) {
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }).start();
    } else {
      Animated.timing(slideAnim, {
        toValue: height,
        duration: 300,
        useNativeDriver: true,
      }).start();
    }
  }, [visible]);

  if (!visible) return null;

  return (
    <Modal transparent visible={visible} animationType="none">
      <View style={styles.overlay}>
        <TouchableOpacity style={styles.backdrop} onPress={onClose} />
        <Animated.View
          style={[
            styles.bottomSheet,
            { transform: [{ translateY: slideAnim }] },
          ]}
        >
          <Text style={styles.title}>{documentName}</Text>
          <Text style={styles.subText}>
            Upload PDF, JPG, PNG files. All files are encrypted and synced with
            Salesforce.
          </Text>

          {/* Upload Area */}
          <TouchableOpacity
            style={styles.uploadBox}
            onPress={() => {
              // TODO: add file picker here
              setFileUri(
                "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e"
              );
            }}
          >
            {fileUri ? (
              <View>
                <Image source={{ uri: fileUri }} style={styles.previewImage} />
                <TouchableOpacity style={styles.deleteIcon}>
                  <DeleteIcon width={20} height={20} />
                </TouchableOpacity>
              </View>
            ) : (
              <View style={{ alignItems: "center" }}>
                <UploadIcon width={54} height={54} />
                <Text style={styles.tapText}>Tap to select files</Text>
              </View>
            )}
             {!fileUri && (
            <TouchableOpacity style={styles.uploadBtn}>
              <Text style={styles.uploadBtnText}>Upload Document</Text>
            </TouchableOpacity>
          )}
          </TouchableOpacity>

         

{/* Info Section */}
{/* Info Section */}
<View style={styles.infoWrapper}>
  <Vector style={{ marginTop: 3 }} />
  <View>
    <Text style={styles.infoText}>
      Accepted File Types :- Pdf, Jpg, Png
    </Text>
    <Text style={styles.maxSizeText}>
      Maximum file size: 10MB per file
    </Text>
  </View>
</View>
   

          {/* Close Btn */}
          
        </Animated.View>
      </View>
    </Modal>
  );
};

export default UploadModal;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0,0,0,0.4)",
  },
  backdrop: {
    flex: 1,
  },
  bottomSheet: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 16,
  },
  title: {
    fontFamily: FontConstants.Regular,
    fontSize: moderateScale(20),
    textAlign: "center",
    marginBottom: 8,
  },
  subText: {
    fontSize: moderateScale(14),
    textAlign: "center",
    color: "#444",
    marginBottom: 16,
     fontFamily: FontConstants.Regular,

  },
  uploadBox: {
    borderWidth: 1,
    borderColor: "#263741",
    borderStyle: "dashed",
    borderRadius: 20,
    padding: 20,
    alignItems: "center",
    marginBottom: 12,
    height:moderateScale(180),
    justifyContent:'center',
    backgroundColor:'#F3FAFF',
    gap:15


  },
  tapText: {
    fontFamily: FontConstants.Regular,
    fontSize:moderateScale(14),
    marginTop: 6,
    color: "#666",
  },
  uploadBtn: {
    backgroundColor: "#1F2937",
    borderRadius: 8,
    paddingVertical: 10,
    alignItems: "center",
    marginBottom: 12,
 
    width:deviceWidth*0.8
  },
  uploadBtnText: {
    color: "#fff",
    fontFamily: FontConstants.Regular,
    fontSize:moderateScale(14)
  },
infoWrapper: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 8, 
    marginTop: 8,
  },
  infoText: {
    fontSize: 14,
    color: "#374151",
    fontFamily: FontConstants.Regular,
  },
  maxSizeText: {
    fontSize: 13,
    color: "#555",
    marginTop: 2,
    fontFamily: FontConstants.Regular,
  },
  previewImage: {
    width: "100%",
    height: 140,
    borderRadius: 8,
  },
  deleteIcon: {
    position: "absolute",
    top: 6,
    right: 6,
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 4,
  },
  closeBtn: {
    textAlign: "center",
    marginTop: 12,
    color: "red",
    fontFamily: FontConstants.Medium,
  },
});
