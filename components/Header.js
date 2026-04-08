import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';

const Header = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      <View style={styles.header}>
        {/* Left placeholder */}
        <View style={styles.placeholder} />

        {/* Logo */}
        <View style={styles.logoContainer}>
          <Ionicons name="diamond" size={24} color="#FFD700" />
          <Text style={styles.logoText}>GoldVault</Text>
        </View>

        {/* Menu */}
        <TouchableOpacity
          style={styles.menuButton}
          onPress={() => navigation.openDrawer()}
        >
          <Ionicons name="menu" size={28} color="#FFD700" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#000',
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#222',
  },

  placeholder: {
    width: 28,
  },

  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  logoText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFD700',
    marginLeft: 8,
  },

  menuButton: {
    padding: 4,
  },
});