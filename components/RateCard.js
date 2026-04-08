import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const RateCard = ({ metal, rate, change, icon }) => {
  const isPositive = change >= 0;

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Ionicons name={icon} size={32} color="#FFD700" />
        <Text style={styles.metalName}>{metal}</Text>
      </View>
      <View style={styles.rateContainer}>
        <Text style={styles.currency}>₹</Text>
        <Text style={styles.rate}>{rate}</Text>
        <Text style={styles.unit}>/gram</Text>
      </View>
      <View style={styles.changeContainer}>
        <Ionicons
          name={isPositive ? 'trending-up' : 'trending-down'}
          size={16}
          color={isPositive ? '#4CAF50' : '#FF4444'}
        />
        <Text style={[styles.change, { color: isPositive ? '#4CAF50' : '#FF4444' }]}>
          {isPositive ? '+' : ''}{change}%
        </Text>
        <Text style={styles.period}>today</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#1A1A1A',
    borderRadius: 16,
    padding: 20,
    marginHorizontal: 20,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#2A2A2A',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  metalName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFF',
    marginLeft: 10,
  },
  rateContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: 10,
  },
  currency: {
    fontSize: 20,
    color: '#FFD700',
    fontWeight: 'bold',
  },
  rate: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFD700',
    marginLeft: 5,
  },
  unit: {
    fontSize: 14,
    color: '#999',
    marginLeft: 5,
  },
  changeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  change: {
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 5,
  },
  period: {
    fontSize: 12,
    color: '#666',
    marginLeft: 5,
  },
});

export default RateCard;
