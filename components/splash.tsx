import { SplashScreen } from 'expo-router';
import { useEffect } from 'react';

SplashScreen.preventAutoHideAsync();

export default function SplashScreenController() {
 useEffect(() => {
   const timer = setTimeout(() => {
     SplashScreen.hideAsync();
   }, 3000); // 10 seconds

   return () => clearTimeout(timer);
 }, []);

 return null;
}