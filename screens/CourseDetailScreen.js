import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function CourseDetailScreen({ route }) {
  const { cours } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{cours.name}</Text>
      <Text style={styles.description}>{cours.description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, justifyContent:'center', alignItems:'center', backgroundColor:'#e3f2fd' },
  title: { fontSize:26, fontWeight:'bold', marginBottom:10, color:'#1565c0' },
  description: { fontSize:18, textAlign:'center', color:'#333' },
});
