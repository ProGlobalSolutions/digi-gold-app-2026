import React from 'react';
import { View, StyleSheet, ScrollView, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../components/Header';
import RateCard from '../components/RateCard';
import BannerCard from '../components/BannerCard';

const HomeScreen = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <Header navigation={navigation} />
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          {/* Rate Cards */}
          <View style={styles.section}>
            <RateCard
              metal="Gold"
              rate="13,885"
              change={1.2}
              icon="diamond-outline"
            />
            <RateCard
              metal="Silver"
              rate="265"
              change={-0.5}
              icon="analytics-outline"
            />
          </View>

          {/* Banner */}
          <BannerCard />

          {/* Description Section */}
          <View style={styles.descriptionContainer}>
            <Text style={styles.descriptionTitle}>Why Invest in Gold?</Text>
            <Text style={styles.descriptionText}>
              Gold has been a symbol of  wealth  and prosperity for centuries.
              With our digital gold investment platform, you can start investing
              in 24K pure gold with as little as ₹100.
            </Text>
            <Text style={styles.descriptionText}>
              • 100% Safe and Secure{'\n'}
              • Zero Storage Charges{'\n'}
              • Instant Buy and Sell{'\n'}
              • 24K 99.9% Pure Gold{'\n'}
              • Insured by IDBI Federal
            </Text>
          </View>

          {/* Features */}
          <View style={styles.featuresContainer}>
            <View style={styles.featureCard}>
              <Text style={styles.featureIcon}>🎯</Text>
              <Text style={styles.featureTitle}>Set Goals</Text>
              <Text style={styles.featureDesc}>Create savings targets</Text>
            </View>
            <View style={styles.featureCard}>
              <Text style={styles.featureIcon}>🔄</Text>
              <Text style={styles.featureTitle}>Auto-Invest</Text>
              <Text style={styles.featureDesc}>Recurring purchases</Text>
            </View>
            <View style={styles.featureCard}>
              <Text style={styles.featureIcon}>📊</Text>
              <Text style={styles.featureTitle}>Track Portfolio</Text>
              <Text style={styles.featureDesc}>Real-time updates</Text>
            </View>
          </View>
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
  content: {
    paddingBottom: 20,
  },
  section: {
    paddingTop: 20,
  },
  descriptionContainer: {
    marginHorizontal: 20,
    marginTop: 10,
    marginBottom: 20,
    padding: 20,
    backgroundColor: '#1A1A1A',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#2A2A2A',
  },
  descriptionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFD700',
    marginBottom: 15,
  },
  descriptionText: {
    fontSize: 14,
    color: '#CCC',
    lineHeight: 22,
    marginBottom: 10,
  },
  featuresContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  featureCard: {
    flex: 1,
    backgroundColor: '#1A1A1A',
    borderRadius: 12,
    padding: 15,
    marginHorizontal: 5,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#2A2A2A',
  },
  featureIcon: {
    fontSize: 32,
    marginBottom: 10,
  },
  featureTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#FFF',
    marginBottom: 5,
    textAlign: 'center',
  },
  featureDesc: {
    fontSize: 11,
    color: '#999',
    textAlign: 'center',
  },
});

export default HomeScreen;
