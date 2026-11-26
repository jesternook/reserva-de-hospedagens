import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AuthProvider from './src/auth/AuthProvider';
import AppNavigator from './src/navigation/AppNavigator';
import {PaperProvider} from "react-native-paper";
import {paperTheme} from "./src/constants/paperTheme";
import { pt, registerTranslation } from "react-native-paper-dates"

registerTranslation("pt", pt)

export default function App() {
  return (
    <SafeAreaProvider>
        <PaperProvider theme={paperTheme}>
            <StatusBar style="dark" />
            <AuthProvider>
                <AppNavigator />
            </AuthProvider>
        </PaperProvider>
    </SafeAreaProvider>
  );
}
