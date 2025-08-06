import { StatusBar } from 'expo-status-bar';
import HomeScreen from './src/screens/HomeScreen/HomeScreen';
import FormScreen from './src/screens/FormScreen/FormScreen';
import { use, useState } from 'react';

type Screen = 'Form' | 'Home'
export default function App() {
  const[firstScreen,setScreen] = useState<Screen>('Home')
  return (
   <>
    {firstScreen === 'Home' && <HomeScreen changeScreen={setScreen}/>}
    {firstScreen === 'Form' && <FormScreen/>}
   </>
  );
}


