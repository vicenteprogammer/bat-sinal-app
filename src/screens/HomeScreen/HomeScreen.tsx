import React, { useState } from "react";

import { View} from 'react-native'
import Logo from "../../components/Logo/Logo";
import { styles } from "./styles";
import Button from "../../components/Button/Button";


interface Props{
    changeScreen: (screen: 'Form') => void
}

export default function HomeScreen({changeScreen}: Props){
    return(
        <View style={styles.container}>
            <Logo/>
            <Button title={'Ativar Bat Sinal '} onPress={()=> changeScreen('Form')} />
        </View>
    )
}