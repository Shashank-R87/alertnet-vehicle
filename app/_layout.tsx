import { AuthProvider, useAuth } from "@/context/AuthContext";
import {
  Poppins_400Regular,
  Poppins_500Medium,
  useFonts,
} from "@expo-google-fonts/poppins";
import { GoogleSignin } from "@react-native-google-signin/google-signin";
import { Slot, useRouter, useSegments } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import Toast from 'react-native-toast-message';
import "../global.css";

SplashScreen.preventAutoHideAsync();

GoogleSignin.configure({
  iosClientId:
    "116250151998-6qrvdp9o8l77i8ljncn8enr7df1uv1re.apps.googleusercontent.com",
  webClientId:
    "116250151998-bhpasbqa1mhn3ucp969enks7sdmcf0pr.apps.googleusercontent.com",
  profileImageSize: 150,
});

function RootLayoutNav() {
  const { user, isLoading } = useAuth();
  const router = useRouter();
  const segments = useSegments();

  const [fontsLoaded] = useFonts({
    Poppins_400Regular,
    Poppins_500Medium,
  });

  useEffect(() => {
    if (isLoading || !fontsLoaded) {
      return;
    }

    const inAppGroup = segments[0] === "(app)";
    const inAuthGroup = segments[0] === "(auth)";

    if (user && !inAppGroup) {
      router.replace({ pathname: "/home" });
    } else if (!user && !inAuthGroup) {
      router.replace({ pathname: "/login" });
    }

    SplashScreen.hideAsync();
  }, [user, isLoading, fontsLoaded, segments]);

  if (isLoading || !fontsLoaded) {
    return null;
  }

  return <Slot />;
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <RootLayoutNav />
      <Toast />
    </AuthProvider>
  );
}
