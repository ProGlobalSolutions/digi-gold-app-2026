import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { DrawerContentScrollView } from '@react-navigation/drawer';
import { Ionicons } from '@expo/vector-icons';

const CustomDrawerContent = (props) => {
  const { navigation } = props;

  const menuItems = [
    { icon: 'person-outline', label: 'My Profile' },
    { icon: 'lock-closed-outline', label: 'Change MPIN' },
    { icon: 'flag-outline', label: 'Set Savings Target' },
    { icon: 'notifications-outline', label: 'Notification Settings' },
    { icon: 'gift-outline', label: 'Referral Program' },
    { icon: 'time-outline', label: 'History' },
    { icon: 'settings-outline', label: 'Settings' },
    { icon: 'information-circle-outline', label: 'About' },
    { icon: 'headset-outline', label: 'Support' },
  ];

  const handlePress = (label) => {
    console.log(label);
    navigation.closeDrawer(); // close drawer after click
  };

  return (
    <View style={styles.container}>
      <DrawerContentScrollView
        {...props}
        contentContainerStyle={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        {/* Profile */}
        <View style={styles.profileSection}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>A</Text>
          </View>
          <Text style={styles.name}>Aravind</Text>
          <Text style={styles.phone}>+91 9159385383</Text>
        </View>

        {/* Menu */}
        <View style={styles.menuSection}>
          {menuItems.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={styles.menuItem}
              onPress={() => handlePress(item.label)}
            >
              <Ionicons name={item.icon} size={22} color="#FFD700" />
              <Text style={styles.menuText}>{item.label}</Text>
              <Ionicons name="chevron-forward" size={18} color="#666" />
            </TouchableOpacity>
          ))}
        </View>
      </DrawerContentScrollView>

      {/* Logout */}
      <TouchableOpacity
        style={styles.logoutButton}
        onPress={() => {
          console.log('Logout');
          navigation.closeDrawer();
        }}
      >
        <Ionicons name="log-out-outline" size={22} color="#FF4444" />
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
};

export default CustomDrawerContent;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },

  scrollView: {
    flexGrow: 1,
  },

  profileSection: {
    alignItems: 'center',
    paddingVertical: 30,
    borderBottomWidth: 1,
    borderBottomColor: '#222',
  },

  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#FFD700',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },

  avatarText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#000',
  },

  name: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },

  phone: {
    fontSize: 14,
    color: '#888',
  },

  menuSection: {
    marginTop: 10,
  },

  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#111',
  },

  menuText: {
    flex: 1,
    marginLeft: 15,
    fontSize: 16,
    color: '#fff',
  },

  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 18,
    borderTopWidth: 1,
    borderTopColor: '#222',
  },

  logoutText: {
    marginLeft: 15,
    fontSize: 16,
    color: '#FF4444',
    fontWeight: '600',
  },
});