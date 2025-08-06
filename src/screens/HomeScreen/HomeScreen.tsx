import React from "react";

import { View} from 'react-native'
import Logo from "../../components/Logo/Logo";
import { styles } from "./styles";
import Button from "../../components/Button/Button";

export default function HomeScreen(){
    return(
        <View style={styles.container}>
            <Logo/>
            <Button/>
        </View>
    )
}