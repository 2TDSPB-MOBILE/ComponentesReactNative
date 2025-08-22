import {View,Text,StyleSheet} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import Quadrado from './src/components/Quadrado'

export default function TelaPrincipal(){
    return(
        <SafeAreaView style={estilo.principal}>
         <View style={estilo.secundario}>
            <Quadrado/>
            <Quadrado cor='orange'/>
            <Quadrado cor='blue'/>
            <Quadrado cor='red'/>
            <Quadrado cor='green'/>.
         </View>  
        </SafeAreaView>        
    )
}
const estilo = StyleSheet.create({
    principal:{
        backgroundColor:'gray',
        flex:1,
        justifyContent:'flex-start',
        alignItems:'flex-start'
    },
    secundario:{
        flexDirection:'row',
        justifyContent:'center',
        width:'100%',
        height:70,
        backgroundColor:'cyan',
       
    }
})