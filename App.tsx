// App.tsx
import React from "react";
import { View, StyleSheet, ActivityIndicator } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";

// Contextos
import { AuthProvider, useAuth } from "./src/context/AuthContext";
import { RouteProvider } from "./src/context/RouteContext";

// Pantallas
import WelcomeScreen from "./src/screens/WelcomeScreen";
import Login from "./src/screens/Login";
import Register from "./src/screens/Register";
import HeaderMovilidad from "./src/components/HeaderMovilidad";
import BottomMenuScrollable from "./src/components/BottomMenu";

// Secciones
import HomeScreen from "./src/screens/Home";
import IniciarRutaScreen from "./src/screens/IniciarRuta";
import RutasScreen from "./src/screens/Rutas";
import PuntosScreen from "./src/screens/Puntos";
import DashboardScreen from "./src/screens/Dashboard";
import EmisionCo2Screen from "./src/screens/EmisionCo2";

const Stack = createStackNavigator();

function SplashScreen() {
  return (
    <View style={styles.splash}>
      <ActivityIndicator size="large" color="#0E8C3F" />
    </View>
  );
}

// 🧭 Layout principal
function MainLayout() {
  const { user } = useAuth();

  return (
    <View style={styles.mainContainer}>
      <HeaderMovilidad
        userName={user?.nombre || "Usuario"}
        onUserPress={() => console.log("Perfil presionado")}
      />

      <View style={styles.stackWrapper}>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen name="IniciarRuta" component={IniciarRutaScreen} />
          <Stack.Screen name="Rutas" component={RutasScreen} />
          <Stack.Screen name="Puntos" component={PuntosScreen} />
          <Stack.Screen name="Dashboard" component={DashboardScreen} />
          <Stack.Screen name="EmisionCo2" component={EmisionCo2Screen} />
        </Stack.Navigator>
      </View>

      {/* Menú siempre visible (dentro del mismo contenedor) */}
      <BottomMenuScrollable />
    </View>
  );
}

// Stack de autenticación
function AuthStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Welcome" component={WelcomeScreen} />
      <Stack.Screen name="Login" component={Login} />
      <Stack.Screen name="Register" component={Register} />
    </Stack.Navigator>
  );
}

// RootNavigator
function RootNavigator() {
  const { isSignedIn, loading } = useAuth();
  if (loading) return <SplashScreen />;
  return isSignedIn ? <MainLayout /> : <AuthStack />;
}

// App principal
export default function App() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <RouteProvider>
          <NavigationContainer>
            <RootNavigator />
          </NavigationContainer>
        </RouteProvider>
      </AuthProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  splash: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#ACF4C8",
  },
  mainContainer: {
    flex: 1,
    backgroundColor: "#fff",
  },
  stackWrapper: {
    flex: 1,
    marginBottom: 85, // espacio para el menú
  },
});




