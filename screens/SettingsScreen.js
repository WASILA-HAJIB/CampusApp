import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export default function SettingsScreen({ onLogout }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Réglages</Text>

      <View style={styles.card}>
        <Text style={styles.item}>Option 1 : Notifications</Text>
        <Text style={styles.item}>Option 2 : Thème</Text>
      </View>

      <TouchableOpacity onPress={onLogout} style={styles.logoutButton}>
        <Text style={styles.logoutText}>Déconnexion</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, padding:20, backgroundColor:'#fff' },
  title: { fontSize:22, fontWeight:'bold', marginBottom:20, color:'#1565c0' },
  card: { backgroundColor:'#f5f7fa', padding:16, borderRadius:10, marginBottom:24 },
  item: { fontSize:16, color:'#333', marginVertical:6 },
  logoutButton: {
    backgroundColor:'#e53935',
    paddingVertical:12,
    borderRadius:8,
    alignItems:'center',
  },
  logoutText: { color:'#fff', fontSize:16, fontWeight:'700' },
});
