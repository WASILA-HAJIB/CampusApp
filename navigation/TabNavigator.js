import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import CoursesScreen from '../screens/CoursesScreen';
import ProfileScreen from '../screens/ProfileScreen';
import { createStackNavigator } from '@react-navigation/stack';
import CourseDetailScreen from '../screens/CourseDetailScreen';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

function CoursesStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Cours" component={CoursesScreen} />
      <Stack.Screen name="Détail" component={CourseDetailScreen} />
    </Stack.Navigator>
  );
}

export default function TabNavigator({ route }) {
  const pseudo = route.params?.pseudo || "Utilisateur";

  return (
    <Tab.Navigator>
      <Tab.Screen name="Cours" component={CoursesStack} />
      <Tab.Screen name="Profil" component={ProfileScreen} initialParams={{ pseudo }} />
    </Tab.Navigator>
  );
}
