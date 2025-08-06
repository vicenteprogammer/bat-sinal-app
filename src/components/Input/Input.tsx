import React, { useState } from "react";
import { TextInput, View, Text } from "react-native";
import { styles } from "./styles";

export default function Input(){
    const[inputValue, setInputValue] =  useState('')
    return(
        <>
        
        <View style={styles.labelStyle}>
            <View style={styles.boxInput}>
                <Text style={styles.textStyle} >Nome</Text>
                <TextInput value={inputValue} onChange={(e)=> setInputValue(e.nativeEvent.text)} 
                placeholder="Digite o seu nome" style={styles.inputStyle} />
            </View>
        </View>

        <View style={styles.labelStyle}>
            <View style={styles.boxInput}>
                <Text style={styles.textStyle} >Telefone</Text>
                <TextInput placeholder="Digite o seu telefone" style={styles.inputStyle} />
            </View>
        </View>

        <View style={styles.labelStyle}>
            <View style={styles.boxInput}>
                <Text style={styles.textStyle} >Email</Text>
                <TextInput placeholder="Digite o seu email" style={styles.inputStyle} />
            </View>
        </View>

        <View style={styles.labelStyle}>
            <View style={styles.boxInput}>
                <Text style={styles.textStyle} >Localização</Text>
                <TextInput placeholder="Digite a sua localização" style={styles.inputStyle} />
            </View>
        </View>
        </>
    )
}