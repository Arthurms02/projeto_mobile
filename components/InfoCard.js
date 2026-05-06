import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function InfoCard({ icon, title }) {
  return (
    <View style={styles.card}>
      <Text style={styles.icon}>{icon}</Text>
      <Text style={styles.text}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: "#F2F4F7",
    padding: 20,
    borderRadius: 16,
    alignItems: "center",
    margin: 5
  },

  icon: {
    fontSize: 22,
    marginBottom: 5
  },

  text: {
    fontWeight: "500"
  }
});