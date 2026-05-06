import React from "react";
import { View, Text, TextInput, StyleSheet } from "react-native";
import colors from "../styles/colors";
import { Ionicons } from "@expo/vector-icons";

export default function InputField({
    label,
    placeholder,
    secure,
    value,
    onChange,
    icon
}) {
    return (
        <View style={styles.inputContainer}>

            <Ionicons
                name={icon}
                size={20}
                color="#666"
                style={{ marginRight: 8 }}
            />

            <TextInput
                style={styles.input}
                placeholder={placeholder}
                secureTextEntry={secure}
                value={value}
                onChangeText={onChange}
            />

        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        marginBottom: 15
    },

    label: {
        marginBottom: 6,
        color: "#333",
        fontWeight: "600"
    },

    inputContainer: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#F2F4F7",
        borderRadius: 14,
        paddingHorizontal: 12
    },

    icon: {
        fontSize: 18,
        marginRight: 8
    },

    input: {
        flex: 1,
        paddingVertical: 14
    }
});