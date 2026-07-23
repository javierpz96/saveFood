import "./global.css";
import { StatusBar } from "expo-status-bar";
import { StyleSheet } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { DraxProvider } from "react-native-drax";
import { SafeAreaProvider } from "react-native-safe-area-context";
import CollisionModesScreen from "@/screens/CollisionModesScreen";

export default function App() {
  return (
    <GestureHandlerRootView style={styles.root}>
      <SafeAreaProvider>
        <DraxProvider>
          <CollisionModesScreen />
          <StatusBar style="auto" />
        </DraxProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
});
