import React from "react";
import { TouchableOpacity, Text } from "react-native";
import { styles } from "./styles";


export default function Button({title, onPress}){
    return(
        <TouchableOpacity onPress={onPress} style={styles.buttonStyle} >
            <Text  style={styles.textStyle} >{title}</Text>
        </TouchableOpacity>
    )
}