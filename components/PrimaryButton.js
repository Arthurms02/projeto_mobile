import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";
import colors from "../styles/colors";

export default function PrimaryButton({ title, onPress }) {
  return (
    <TouchableOpacity style={styles.button} onPress={onPress}>
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: colors.green,
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 15
  },
  text: {
    color: colors.white,
    fontSize: 16,
    fontWeight: "bold"
  }
});