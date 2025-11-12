import React from "react";
import { TextInput, View, StyleSheet, Text } from "react-native";
import { scale } from "react-native-size-matters";
import { color } from "../utils/colors";
import { FontConstants } from "../utils/fonts";

type Props = {
  label: string;
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
  secureTextEntry?: boolean;
  onfocusprops?: ()=>void;
  capital?:"none" | "sentences" | "words" | "characters";
};

const CustomTextInput = ({ label, placeholder, value, onChangeText, secureTextEntry,onfocusprops,capital }: Props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
  
      onFocus={onfocusprops}
        placeholder={placeholder}
        placeholderTextColor={"#999"}
        value={value}
        onChangeText={onChangeText}
        secureTextEntry={secureTextEntry}
        style={styles.input}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: scale(15),
  },
  label: {
    fontSize: scale(14),
    fontFamily: FontConstants.SemiBold,
    color: color.normalBlack,
    marginBottom: scale(6),
  },
  input: {
    borderWidth: 1,
    borderColor: "#E5E5E5",
    borderRadius: scale(8),
    paddingHorizontal: scale(16),
    paddingVertical: scale(14),
    fontFamily: FontConstants.Regular,
    fontSize: scale(14),
    color: color.normalBlack,
    backgroundColor: color.white,
  },
});

export default CustomTextInput;
