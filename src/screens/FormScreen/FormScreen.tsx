import React from "react";
import { Alert, View } from "react-native";
import Input from "../../components/Input/Input";
import { styles } from "./styles";
import Logo from "../../components/Logo/Logo";
import Button from "../../components/Button/Button";


export default function FormScreen(){
    return(
        <View style={styles.container}>
            <View style={{marginBottom: -50}}>
                <Logo/>
            </View>
            <Input/>
            <View style={{marginTop: 30}}>
                <Button title={'Enviar Bat sinal'} onPress={()=> Alert.alert('Batmóvel a caminho, sinal enviado com sucesso')}/>
            </View>
        </View>
    )
}