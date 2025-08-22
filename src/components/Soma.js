import { View,Text } from "react-native";

export default ({num1,num2})=>{
    //console.log(props)
    return(
        <View>
            <Text>A soma de {num1} com {num2} = {num1+num2}</Text>
        </View>
    )
}