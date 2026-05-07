import React from "react";
import { Text, TouchableOpacity, StyleSheet } from "react-native";
import colors from "../styles/colors";

export default function LinkText({ title, onPress }) {
  return (
    <TouchableOpacity onPress={onPress}>
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  text: {
    color: colors.blueText,
    textAlign: "center",
    marginTop: 10,
    fontSize: 16
  }
});