import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, SafeAreaView } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';


export default function RegisterPage() {
  const [accepted, setAccepted] = useState(false);
  const navigation = useNavigation();

  function handleLogin() {
    navigation.navigate("Login");
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Cabeçalho */}
        <View style={styles.header}>
          <View style={styles.iconBox}><Text style={{fontSize: 24}}>💧</Text></View>
          <Text style={styles.title}>Crie sua Conta</Text>
          <Text style={styles.subtitle}>Cadastre-se para gerenciar sua piscina com precisão.</Text>
        </View>

        {/* Campos de Input */}
        {['Nome Completo', 'E-mail', 'Telefone', 'Senha', 'Confirmar Senha'].map((label, index) => (
          <View key={index} style={styles.inputWrapper}>
            <Text style={styles.label}>{label}</Text>
            <View style={styles.inputContainer}>
              <TextInput placeholder={label === 'Nome Completo' ? 'Seu nome' : label === 'E-mail' ? 'exemplo@email.com' : '••••••••'} style={styles.input} />
            </View>
          </View>
        ))}

        {/* Termos */}
        <TouchableOpacity style={styles.checkboxContainer} onPress={() => setAccepted(!accepted)}>
          <View style={[styles.checkbox, accepted && styles.checked]} />
          <Text style={styles.termsText}>Li e aceito os Termos de Uso e a Política de Privacidade</Text>
        </TouchableOpacity>

        {/* Botão Cadastrar */}
        <TouchableOpacity style={styles.registerButton}>
          <Text style={styles.registerButtonText}>Cadastrar</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={handleLogin}>
          <Text style={styles.loginLink}>Já tenho uma conta? Entrar</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fdfdfd', alignItems: 'center', justifyContent: 'center', padding: 20 },
  header: { alignItems: 'center', marginBottom: 20, marginTop: 20 },
  iconBox: { backgroundColor: '#e0f2fe', padding: 20, borderRadius: 20, marginBottom: 10 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#003566' },
  subtitle: { textAlign: 'center', color: '#666', marginTop: 5, width: '80%' },
  inputWrapper: { marginBottom: 15 },
  label: { fontSize: 14, fontWeight: '600', color: '#333', marginBottom: 5 },
  inputContainer: { backgroundColor: '#f9f9f9', padding: 15, borderRadius: 12, borderWidth: 1, borderColor: '#eee' },
  checkboxContainer: { flexDirection: 'row', alignItems: 'center', marginVertical: 10 },
  checkbox: { width: 20, height: 20, borderWidth: 1, borderColor: '#ccc', borderRadius: 4, marginRight: 10 },
  checked: { backgroundColor: '#0077b6' },
  termsText: { fontSize: 12, color: '#444', flex: 1 },
  registerButton: { backgroundColor: '#0077b6', padding: 18, borderRadius: 12, alignItems: 'center', marginVertical: 15 },
  registerButtonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  loginLink: { textAlign: 'center', color: '#0077b6', fontWeight: 'bold', marginBottom: 20 },
  footerCards: { flexDirection: 'row', justifyContent: 'space-between', gap: 10 },
  infoCard: { flex: 1, backgroundColor: '#f0f4f8', padding: 20, borderRadius: 15, alignItems: 'center' },
  infoText: { marginTop: 10, fontWeight: '600', color: '#333' }
});