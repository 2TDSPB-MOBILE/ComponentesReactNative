import { SafeAreaView } from 'react-native-safe-area-context';
import Primeiro from './src/components/Primeiro';
import { Button,Alert,Text,FlatList,StyleSheet } from 'react-native';
import { useState } from 'react';
import ListaAlunos from './src/ListaAlunos';
import style from './src/style';
import Soma from './src/components/Soma';

export default function App() {
  const [numero,setNumero]=useState(30)

  const teste = ()=>{
    Alert.alert("Atenção","Botão Clicado",[
      {text:"OKAY",
        onPress:()=>console.log("OK Clicado")
      },
      {text:"Cancelar",
        onPress:()=>console.log("Cancelar clicado")
      }
    ],{cancelable:true})
  }


  return (
      <SafeAreaView>
        {/* <Soma num1={25} num2={30}/> */}
        {/* <Primeiro />
        <Button title='Desafio' onPress={teste}/>
        <Button title='Decrementar'onPress={()=>setNumero(numero-1)}/>
        <Button title='Incrementar'onPress={()=>setNumero(numero+1)}/>
        <Text style={estilos.textoGrande}>Numero:{numero}</Text>
        <Text style={{color:'blue',fontSize:15}}>Aula Desenvolvimento Mobile</Text>
        <Text style={style.textoPequeno}>Aula de Componentes - React Native</Text> */}



        
        {/* <FlatList
          data={ListaAlunos}
          renderItem={({item})=>{
            return(
              <>
                <Text>{item.nome}</Text>
                <Text>{item.nFaltas}</Text>
              </>
             
            )
          }}
        /> */}
      </SafeAreaView>
     
  );
}

const estilos = StyleSheet.create({
  textoGrande:{
    fontSize:20,
    color:'red',
    fontWeight:500
  }
})


