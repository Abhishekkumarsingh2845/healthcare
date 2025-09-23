import React from "react";
import { Modal, View, Text, TouchableOpacity, StyleSheet } from "react-native";

const AlertBox = ({ visible, title, message, onCancel, onConfirm,title2 }) => {
  return (
    <Modal transparent visible={visible} animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.box}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.message}>{message}</Text>

          <View style={styles.row}>
            <TouchableOpacity onPress={onCancel}>
              <Text style={styles.cancel}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={onConfirm}>
              <Text style={styles.delete}>{title2}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "rgba(0,0,0,0.5)" },
  box: { backgroundColor: "#fff", borderRadius: 8, padding: 20, width: "80%" },
  title: { fontSize: 18, fontWeight: "bold", marginBottom: 10 },
  message: { fontSize: 14, marginBottom: 20 },
  row: { flexDirection: "row", justifyContent: "flex-end" },
  cancel: { marginRight: 20, fontSize: 16, color: "gray" },
  delete: { fontSize: 16, color: "red", fontWeight: "bold" }
});

export default AlertBox;
