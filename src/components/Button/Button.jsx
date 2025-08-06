import React from "react";
import { TouchableOpacity, Text } from "react-native";
import { styles } from "./styles";


export default function Button(){
    return(
        <TouchableOpacity style={styles.buttonStyle} >
            <Text  style={styles.textStyle} >Ativar Bat Sinal</Text>
        </TouchableOpacity>
    )
}