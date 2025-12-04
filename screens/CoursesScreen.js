import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';

const courses = [
  { id: '1', name: 'Mathématiques', description: 'Cours sur les équations et algèbre.' },
  { id: '2', name: 'Informatique', description: 'Programmation et structures de données.' },
  { id: '3', name: 'Physique', description: 'Mécanique et électricité.' },
];

export default function CoursesScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Liste des matières</Text>
      <FlatList
        data={courses}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate('Détail', { cours: item })}
          >
            <Text style={styles.courseName}>{item.name}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, padding:20, backgroundColor:'#f5f5f5' },
  title: { fontSize:22, fontWeight:'bold', marginBottom:15, color:'#1565c0' },
  card: { backgroundColor:'#fff', padding:15, marginBottom:10, borderRadius:8, elevation:3 },
  courseName: { fontSize:18, fontWeight:'600' },
});
