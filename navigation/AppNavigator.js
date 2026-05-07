import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import LoginScreen from "../pages/LoginScreen";
import RegisterScreen from "../pages/RegisterScreen";
import ClientesPage from "../pages/ClientesPage";
import AgendaPage from "../pages/Agenda";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Register" component={RegisterScreen} />
        <Stack.Screen name="Clientes" component={ClientesPage} />
        <Stack.Screen name="Agenda" component={AgendaPage} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}