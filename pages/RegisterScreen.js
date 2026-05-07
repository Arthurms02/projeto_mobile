import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity
} from "react-native";

import { useNavigation } from "@react-navigation/native";

import InputField from "../components/InputField";
import Checkbox from "../components/Checkbox";
import InfoCard from "../components/InfoCard";
import PrimaryButton from "../components/PrimaryButton";

export default function RegisterScreen() {
  const navigation = useNavigation();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    accepted: false
  });

  function handleChange(field, value) {
    setForm({ ...form, [field]: value });
  }

  function handleRegister() {
    if (!form.accepted) {
      alert("Você precisa aceitar os termos");
      return;
    }

    if (form.password !== form.confirmPassword) {
      alert("As senhas não coincidem");
      return;
    }

    console.log("Cadastro:", form);
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>

      {/* BOTÃO VOLTAR */}
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text style={styles.header}>← Cadastrar Conta</Text>
      </TouchableOpacity>

      {/* LOGO */}
      <View style={styles.logo}>
        <Text style={{ fontSize: 30 }}>💧</Text>
      </View>

      {/* TÍTULO */}
      <Text style={styles.title}>Crie sua Conta</Text>
      <Text style={styles.subtitle}>
        Cadastre-se para gerenciar sua piscina com precisão.
      </Text>

      {/* INPUTS */}
      <InputField
        label="Nome Completo"
        placeholder="Seu nome"
        icon="person-outline"
        value={form.name}
        onChange={(v) => handleChange("name", v)}
      />

      <InputField
        label="E-mail"
        placeholder="email@email.com"
        icon="mail-outline"
        value={form.email}
        onChange={(v) => handleChange("email", v)}
      />

      <InputField
        label="Telefone"
        placeholder="(00) 00000-0000"
        icon="call-outline"
        value={form.phone}
        onChange={(v) => handleChange("phone", v)}
      />

      <InputField
        label="Senha"
        placeholder="********"
        icon="lock-closed-outline"
        secure
        value={form.password}
        onChange={(v) => handleChange("password", v)}
      />

      <InputField
        label="Confirmar Senha"
        placeholder="********"
        icon="lock-closed-outline"
        secure
        value={form.confirmPassword}
        onChange={(v) => handleChange("confirmPassword", v)}
      />

      {/* CHECKBOX */}
      <Checkbox
        value={form.accepted}
        onChange={(v) => handleChange("accepted", v)}
      />

      {/* BOTÃO */}
      <PrimaryButton title="Cadastrar" onPress={handleRegister} />

      {/* LINK LOGIN */}
      <TouchableOpacity onPress={() => navigation.navigate("Login")}>
        <Text style={styles.link}>Já tenho uma conta? Entrar</Text>
      </TouchableOpacity>

      {/* CARDS */}
      <View style={styles.row}>
        <InfoCard icon="🛡️" title="Dados Seguros" />
        <InfoCard icon="⭐" title="Atendimento VIP" />
      </View>

      <View style={styles.row}>
        <InfoCard icon="➡️" title="Entrar" />
        <InfoCard icon="❓" title="Ajuda" />
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#E6EEF3",
    padding: 20
  },

  header: {
    fontSize: 16,
    marginBottom: 10
  },

  logo: {
    alignSelf: "center",
    backgroundColor: "#CFE3F1",
    padding: 20,
    borderRadius: 20,
    marginBottom: 15
  },

  title: {
    textAlign: "center",
    fontSize: 26,
    fontWeight: "bold",
    color: "#0C3C5D"
  },

  subtitle: {
    textAlign: "center",
    marginBottom: 20
  },

  link: {
    textAlign: "center",
    marginTop: 10,
    color: "#0C3C5D",
    fontWeight: "600"
  },

  row: {
    flexDirection: "row",
    marginTop: 10
  }
});