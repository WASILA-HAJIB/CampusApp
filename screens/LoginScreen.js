import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';

export default function LoginScreen({ navigation }) {
  const [pseudo, setPseudo] = useState('');

  const onSubmit = () => {
    const name = pseudo.trim();
    if (!name) {
      Alert.alert('Pseudo requis', 'Merci de saisir votre pseudo.');
      return;
    }
    navigation.replace('Main', { pseudo: name });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Connexion</Text>
      <TextInput
        style={styles.input}
        placeholder="Entrez votre pseudo"
        value={pseudo}
        onChangeText={setPseudo}
      />
      <Button title="Se connecter" onPress={onSubmit} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, justifyContent:'center', alignItems:'center', backgroundColor:'#f0f4f7' },
  title: { fontSize:24, marginBottom:20, fontWeight:'bold', color:'#1565c0' },
  input: { borderWidth:1, borderColor:'#ccc', padding:10, width:'80%', marginBottom:20, borderRadius:8 }
});
