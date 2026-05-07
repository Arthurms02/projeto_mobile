import React, { useState } from "react";
import { TextInput, StyleSheet } from "react-native";
import colors from "../styles/colors";

export default function InputPassword({ value, onChange }) {
  return (
    <TextInput
      style={styles.input}
      placeholder="Digite sua senha"
      secureTextEntry
      value={value}
      onChangeText={onChange}
    />
  );
}

const styles = StyleSheet.create({
  input: {
    backgroundColor: colors.gray,
    borderRadius: 12,
    padding: 15,
    fontSize: 18,
    textAlign: "center",
    marginTop: 20
  }
});