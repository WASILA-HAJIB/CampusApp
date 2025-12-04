import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';

export default function ProfileScreen({ route }) {
  const pseudo = route.params?.pseudo || "Utilisateur";

  return (
    <View style={styles.container}>
      <Image
        source={{ uri: 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png' }}
        style={styles.avatar}
      />
      <Text style={styles.name}>{pseudo}</Text>
      <Text style={styles.info}>Email: {pseudo.toLowerCase()}@campus.edu</Text>
      <Text style={styles.info}>Programme: Informatique</Text>
      <Text style={styles.info}>Année: 2025</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, justifyContent:'center', alignItems:'center', backgroundColor:'#fafafa' },
  avatar: { width:100, height:100, borderRadius:50, marginBottom:20 },
  name: { fontSize:24, fontWeight:'bold', color:'#2e7d32' },
  info: { fontSize:16, color:'#555', marginTop:5 },
});
