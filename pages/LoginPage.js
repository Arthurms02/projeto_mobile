import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';


export default function LoginPage() {
    const [showPassword, setShowPassword] = useState(false);
    const navigation = useNavigation();

    function handleCreateAccount() {
        navigation.navigate("Register");
        console.log("Criar conta");
    }

    function handleLogin() {
        navigation.navigate("Clientes");
    }

    return (
        <SafeAreaView style={styles.container}>
            {/* Logo e Título */}
            <View style={styles.logoContainer}>
                <View style={styles.iconBox}><Text style={{ color: '#fff' }}>💧</Text></View>
                <Text style={styles.title}>Liquid Logic</Text>
                <Text style={styles.subtitle}>Precisão em cada gota.</Text>
            </View>

            {/* Card de Login */}
            <View style={styles.card}>
                <Text style={styles.label}>EMAIL</Text>
                <View style={styles.inputContainer}>
                    <Ionicons name="mail-outline" size={20} color="#888" />
                    <TextInput placeholder="nome@exemplo.com" style={styles.input} />
                </View>

                <View style={styles.passwordHeader}>
                    <Text style={styles.label}>SENHA</Text>
                    <Text style={styles.forgotPassword}>Esqueceu a senha?</Text>
                </View>
                <View style={styles.inputContainer}>
                    <Ionicons name="lock-closed-outline" size={20} color="#888" />
                    <TextInput
                        placeholder="••••••••"
                        secureTextEntry={!showPassword}
                        style={styles.input}
                    />
                    <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                        <Ionicons name={showPassword ? "eye-off-outline" : "eye-outline"} size={20} color="#888" />
                    </TouchableOpacity>
                </View>

                <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
                    <Text style={styles.loginButtonText}>Entrar →</Text>
                </TouchableOpacity>

                <Text style={styles.orText}>OU</Text>

                <TouchableOpacity style={styles.createAccountButton} onPress={handleCreateAccount}>
                    <Text style={styles.createAccountText}>Criar conta</Text>
                </TouchableOpacity>
            </View>

            {/* Footer */}
            <View style={styles.linksFooter}>
                <Text>PRIVACIDADE   TERMOS   SUPORTE</Text>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f0f4f8', alignItems: 'center', justifyContent: 'center'},
    card: { backgroundColor: '#fff', width: '90%', padding: 20, borderRadius: 20, elevation: 5 },
    logoContainer: { alignItems: 'center', marginBottom: 30 },
    iconBox: { backgroundColor: '#0077b6', padding: 15, borderRadius: 10, marginBottom: 10 },
    title: { fontSize: 28, fontWeight: 'bold', color: '#003566' },
    subtitle: { fontSize: 14, color: '#666' },
    label: { fontSize: 12, fontWeight: 'bold', color: '#333', marginBottom: 5 },
    inputContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#f9f9f9', padding: 12, borderRadius: 10, marginBottom: 15, borderWidth: 1, borderColor: '#eee' },
    input: { flex: 1, marginLeft: 10 },
    passwordHeader: { flexDirection: 'row', justifyContent: 'space-between' },
    forgotPassword: { fontSize: 12, color: '#0077b6', fontWeight: 'bold' },
    loginButton: { backgroundColor: '#0077b6', padding: 15, borderRadius: 10, alignItems: 'center' },
    loginButtonText: { color: '#fff', fontWeight: 'bold' },
    orText: { textAlign: 'center', marginVertical: 15, color: '#888' },
    createAccountButton: { borderWidth: 1, borderColor: '#ddd', padding: 15, borderRadius: 10, alignItems: 'center' },
    footer: { flexDirection: 'row', marginTop: 20, alignItems: 'center' },
    linksFooter: { flexDirection: 'row', marginTop: 15, gap: 20, fontSize: 12, color: '#666' }
});