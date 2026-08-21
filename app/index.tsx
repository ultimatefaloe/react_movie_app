import { Link } from "expo-router";
import { Text, View } from "react-native";

export default function App() {
  return (
    <View className="flex-1 items-center justify-center bg-dark-200">
      <Text className="text-xl font-bold text-accent">
        Welcome to Movie App! This is the main entry point of the application.
      </Text>
      <Link href="/onboarding" className="mt-4 rounded bg-accent px-4 py-2">
        <Text className="text-white font-bold">Get Started</Text>
      </Link>
    </View>
  );
}
