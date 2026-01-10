import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Button, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';


export default function HomeScreen() {
  const [text,setText] = useState('')
  return (
    <SafeAreaView style={{backgroundColor:'white'}}>
      <Text style={{ fontSize:32,  }}>Scanner</Text>
      <Text style={{ fontSize:24, }}>Platform: {Platform.OS ==='android' ? 'android' : 'ios'}</Text>
      <ScrollView>
        <View style={styles.yellowcontainer}>
          <TextInput 
            defaultValue={text}
            onChangeText={txt=>setText(txt)}
            style={{borderWidth: 1, padding: 10}}/>
          <Button title="Press me" onPress={()=> console.log('Hello World')} />
          <TouchableOpacity style={styles.btn}  onPress={()=> console.log("Hello World 2")}>
            <Text style={{color: 'white'}}> Click Me Too</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
      <StatusBar style='dark' />
    </SafeAreaView>
  );
}


const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
  yellowcontainer: {
    backgroundColor:'yellow',
    height: 1600 , 
    padding: 20
  },
  btn: {
    padding: 10, 
    backgroundColor:'purple', 
    width:150, 
    height: 100,
    justifyContent:'center', 
    alignItems:'center'
  }
});
