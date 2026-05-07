import React from "react";
import { TouchableOpacity, View, Text, StyleSheet } from "react-native";

export default function Checkbox({ value, onChange }) {
  return (
    <TouchableOpacity style={styles.container} onPress={() => onChange(!value)}>
      <View style={[styles.box, value && styles.checked]} />
      
      <Text style={styles.text}>
        Li e aceito os{" "}
        <Text style={styles.link}>Termos de Uso</Text> e a{" "}
        <Text style={styles.link}>Política de Privacidade</Text>
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginTop: 10
  },

  box: {
    width: 18,
    height: 18,
    borderWidth: 1,
    borderColor: "#999",
    marginRight: 10,
    marginTop: 3,
    borderRadius: 4
  },

  checked: {
    backgroundColor: "#0C3C5D"
  },

  text: {
    flex: 1,
    color: "#333"
  },

  link: {
    color: "#0C3C5D",
    fontWeight: "bold"
  }
});