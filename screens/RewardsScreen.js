import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Header from '../components/Header';

const RewardsScreen = ({ navigation }) => {
  const rewards = [
    {
      id: 1,
      title: 'Daily Login Bonus',
      points: 10,
      description: 'Login daily to earn points',
      icon: 'calendar',
    },
    {
      id: 2,
      title: 'First Investment',
      points: 500,
      description: 'Complete your first investment',
      icon: 'trending-up',
      completed: true,
    },
    {
      id: 3,
      title: 'Refer a Friend',
      points: 1000,
      description: 'Get rewarded for each referral',
      icon: 'people',
    },
    {
      id: 4,
      title: 'Monthly Milestone',
      points: 2000,
      description: 'Invest ₹10,000 in a month',
      icon: 'trophy',
    },
  ];

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <Header navigation={navigation} />
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>Rewards</Text>
        </View>

        {/* Points Card */}
        <View style={styles.pointsCard}>
          <View style={styles.pointsHeader}>
            <Text style={styles.pointsLabel}>Your Points</Text>
            <Ionicons name="diamond" size={24} color="#FFD700" />
          </View>
          <Text style={styles.pointsValue}>1,250</Text>
          <TouchableOpacity style={styles.redeemButton}>
            <Text style={styles.redeemText}>Redeem Points</Text>
          </TouchableOpacity>
        </View>

        {/* Rewards List */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Available Rewards</Text>
          {rewards.map((reward) => (
            <View key={reward.id} style={styles.rewardCard}>
              <View style={[styles.rewardIcon, reward.completed && styles.completedIcon]}>
                <Ionicons
                  name={reward.icon}
                  size={28}
                  color={reward.completed ? '#4CAF50' : '#FFD700'}
                />
              </View>
              <View style={styles.rewardContent}>
                <Text style={styles.rewardTitle}>{reward.title}</Text>
                <Text style={styles.rewardDescription}>{reward.description}</Text>
                <View style={styles.pointsRow}>
                  <Ionicons name="diamond-outline" size={14} color="#FFD700" />
                  <Text style={styles.rewardPoints}>{reward.points} points</Text>
                </View>
              </View>
              {reward.completed && (
                <View style={styles.completedBadge}>
                  <Ionicons name="checkmark-circle" size={24} color="#4CAF50" />
                </View>
              )}
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 15,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFF',
  },
  pointsCard: {
    backgroundColor: '#1A1A1A',
    marginHorizontal: 20,
    marginBottom: 25,
    padding: 25,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#FFD700',
  },
  pointsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  pointsLabel: {
    fontSize: 16,
    color: '#999',
  },
  pointsValue: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#FFD700',
    marginBottom: 20,
  },
  redeemButton: {
    backgroundColor: '#FFD700',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  redeemText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
  },
  section: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFF',
    marginBottom: 15,
  },
  rewardCard: {
    flexDirection: 'row',
    backgroundColor: '#1A1A1A',
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#2A2A2A',
    alignItems: 'center',
  },
  rewardIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#2A2A2A',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  completedIcon: {
    backgroundColor: '#1B5E20',
  },
  rewardContent: {
    flex: 1,
  },
  rewardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFF',
    marginBottom: 5,
  },
  rewardDescription: {
    fontSize: 13,
    color: '#999',
    marginBottom: 8,
  },
  pointsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rewardPoints: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFD700',
    marginLeft: 5,
  },
  completedBadge: {
    marginLeft: 10,
  },
});

export default RewardsScreen;
