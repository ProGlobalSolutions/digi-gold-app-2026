import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Header from '../components/Header';

const NotificationsScreen = ({ navigation }) => {
  const notifications = [
    {
      id: 1,
      icon: 'trending-up',
      title: 'Gold Price Alert',
      message: 'Gold prices increased by 1.2% today',
      time: '2 hours ago',
      color: '#4CAF50',
    },
    {
      id: 2,
      icon: 'gift',
      title: 'Reward Earned',
      message: 'You earned 100 points for daily login',
      time: '5 hours ago',
      color: '#FFD700',
    },
    {
      id: 3,
      icon: 'checkmark-circle',
      title: 'Investment Successful',
      message: 'Your gold purchase of ₹5,000 is complete',
      time: '1 day ago',
      color: '#2196F3',
    },
    {
      id: 4,
      icon: 'flag',
      title: 'Savings Goal Reached',
      message: 'Congratulations! You reached 50% of your target',
      time: '2 days ago',
      color: '#FF9800',
    },
  ];

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <Header navigation={navigation} />
      <View style={styles.header}>
        <Text style={styles.title}>Notifications</Text>
        <TouchableOpacity>
          <Text style={styles.markAll}>Mark all read</Text>
        </TouchableOpacity>
      </View>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {notifications.map((notification) => (
          <TouchableOpacity key={notification.id} style={styles.notificationCard}>
            <View style={[styles.iconContainer, { backgroundColor: `${notification.color}20` }]}>
              <Ionicons name={notification.icon} size={24} color={notification.color} />
            </View>
            <View style={styles.content}>
              <Text style={styles.notificationTitle}>{notification.title}</Text>
              <Text style={styles.message}>{notification.message}</Text>
              <Text style={styles.time}>{notification.time}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFF',
  },
  markAll: {
    fontSize: 14,
    color: '#FFD700',
  },
  scrollView: {
    flex: 1,
  },
  notificationCard: {
    flexDirection: 'row',
    backgroundColor: '#1A1A1A',
    marginHorizontal: 20,
    marginBottom: 12,
    padding: 15,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#2A2A2A',
  },
  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  content: {
    flex: 1,
  },
  notificationTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFF',
    marginBottom: 5,
  },
  message: {
    fontSize: 14,
    color: '#999',
    marginBottom: 5,
  },
  time: {
    fontSize: 12,
    color: '#666',
  },
});

export default NotificationsScreen;
