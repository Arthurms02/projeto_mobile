import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";


import ClientesPage from "../pages/ClientesPage";
import AgendaPage from "../pages/Agenda";
import LoginPage from "../pages/LoginPage";
import RegisterPage from "../pages/RegisterPage";
import EstoquePage from "../pages/EstoquePage";
import FinanceiroPage from "../pages/FinanceiroPage";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Login" component={LoginPage} />
        <Stack.Screen name="Register" component={RegisterPage} />
        <Stack.Screen name="Clientes" component={ClientesPage} />
        <Stack.Screen name="Agenda" component={AgendaPage} />
        <Stack.Screen name="Estoque" component={EstoquePage} />
        <Stack.Screen name="Financeiro" component={FinanceiroPage} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}