import React, { useState } from "react";
import { View, Text, StyleSheet, Image } from "react-native";
import PrimaryButton from "../components/PrimaryButton";
import InputPassword from "../components/InputPassword";
import LinkText from "../components/LinkText";
import colors from "../styles/colors";
import { useNavigation } from "@react-navigation/native";

export default function LoginScreen() {
    const navigation = useNavigation();

    const [password, setPassword] = useState("");

    function handleLogin() {
        navigation.navigate("Clientes");
        console.log("Senha digitada:", password);
    }

    function handleBiometric() {
        console.log("Biometria acionada");
    }

    function handleForgot() {
        console.log("Recuperar senha");
    }

    return (
        <View style={styles.container}>

            {/* Parte superior */}
            <View style={styles.top}>
                <Image
                    source={require("../assets/images/login.png")}
                    style={styles.image}
                />

                <Text style={styles.title}>Gestão Piscinas</Text>
                <Text style={styles.subtitle}>
                    Controle de Serviços e Financeiro
                </Text>
            </View>

            {/* Card */}
            <View style={styles.card}>
                <Text style={styles.loginTitle}>Login</Text>
                <Text style={styles.description}>
                    Digite sua senha para acessar
                </Text>

                <InputPassword value={password} onChange={setPassword} />

                <PrimaryButton title="ENTRAR" onPress={handleLogin} />

                <LinkText title="Criar conta" onPress={() => navigation.navigate("Register")} />
                <LinkText title="Usar Biometria" onPress={handleBiometric} />
                <LinkText title="Esqueci minha senha" onPress={handleForgot} />
            </View>

        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
        padding: 20,
        justifyContent: "space-between"
    },

    top: {
        alignItems: "center",
        marginTop: 40
    },

    image: {
        width: 120,
        height: 120,
        marginBottom: 20
    },

    title: {
        color: colors.white,
        fontSize: 28,
        fontWeight: "bold"
    },

    subtitle: {
        color: colors.white,
        fontSize: 16,
        marginTop: 5,
        textAlign: "center"
    },

    card: {
        backgroundColor: colors.lightGray,
        borderRadius: 20,
        padding: 20
    },

    loginTitle: {
        fontSize: 24,
        fontWeight: "bold",
        textAlign: "center"
    },

    description: {
        textAlign: "center",
        marginTop: 5,
        marginBottom: 10
    }
});