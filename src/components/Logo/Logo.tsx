import React from "react";
import { Image } from "react-native";
import { styles } from "./styles";
import batLogo from '../../../assets/batman-old.png'
export default function Logo(){
    return(
        <Image source={batLogo} style={styles.imgStyle}/>
    )
}