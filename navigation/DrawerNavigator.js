import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { Text, TouchableOpacity, StyleSheet } from 'react-native';
import { CommonActions } from '@react-navigation/native';
import TabNavigator from './TabNavigator';
import SettingsScreen from '../screens/SettingsScreen';

const Drawer = createDrawerNavigator();

export default function DrawerNavigator({ route, navigation }) {
  const pseudo = route.params?.pseudo || 'Utilisateur';

  // Fonction de déconnexion partagée
  const logout = () => {
    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ name: 'Login' }],
      })
    );
  };

  return (
    <Drawer.Navigator
      screenOptions={({ navigation }) => ({
        headerTitle: `Bonjour ${pseudo}`,
        headerRight: () => (
          <TouchableOpacity onPress={logout} style={styles.headerButton}>
            <Text style={styles.headerButtonText}>Déconnexion</Text>
          </TouchableOpacity>
        ),
      })}
    >
      <Drawer.Screen name="Accueil" component={TabNavigator} initialParams={{ pseudo }} />
      <Drawer.Screen name="Réglages">
        {() => <SettingsScreen onLogout={logout} />}
      </Drawer.Screen>
    </Drawer.Navigator>
  );
}

const styles = StyleSheet.create({
  headerButton: {
    marginRight: 12,
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: '#e53935',
    borderRadius: 6,
  },
  headerButtonText: {
    color: '#fff',
    fontWeight: '600',
  },
});
