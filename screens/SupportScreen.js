import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Header from '../components/Header';

const SupportScreen = ({ navigation }) => {
  const supportOptions = [
    {
      id: 1,
      icon: 'chatbubble-ellipses',
      title: 'Live Chat',
      description: 'Chat with our support team',
      color: '#2196F3',
    },
    {
      id: 2,
      icon: 'call',
      title: 'Call Us',
      description: '1800-123-4567 (Toll Free)',
      color: '#4CAF50',
    },
    {
      id: 3,
      icon: 'mail',
      title: 'Email Support',
      description: 'support@goldvault.com',
      color: '#FF9800',
    },
    {
      id: 4,
      icon: 'help-circle',
      title: 'FAQs',
      description: 'Find answers to common questions',
      color: '#9C27B0',
    },
  ];

  const faqs = [
    {
      id: 1,
      question: 'How do I start investing?',
      answer: 'You can start with as little as ₹100',
    },
    {
      id: 2,
      question: 'Is my gold insured?',
      answer: 'Yes, all gold is insured by IDBI Federal',
    },
    {
      id: 3,
      question: 'How do I sell my gold?',
      answer: 'You can sell anytime at live market rates',
    },
  ];

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <Header navigation={navigation} />
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>Support</Text>
          <Text style={styles.subtitle}>We're here to help you</Text>
        </View>

        {/* Support Options */}
        <View style={styles.section}>
          {supportOptions.map((option) => (
            <TouchableOpacity key={option.id} style={styles.optionCard}>
              <View style={[styles.optionIcon, { backgroundColor: option.color + '20' }]}>
                <Ionicons name={option.icon} size={28} color={option.color} />
              </View>
              <View style={styles.optionContent}>
                <Text style={styles.optionTitle}>{option.title}</Text>
                <Text style={styles.optionDescription}>{option.description}</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#666" />
            </TouchableOpacity>
          ))}
        </View>

        {/* FAQs Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Frequently Asked Questions</Text>
          {faqs.map((faq) => (
            <TouchableOpacity key={faq.id} style={styles.faqCard}>
              <View style={styles.faqHeader}>
                <Text style={styles.question}>{faq.question}</Text>
                <Ionicons name="chevron-down" size={20} color="#FFD700" />
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Quick Actions */}
        <View style={styles.quickActions}>
          <TouchableOpacity style={styles.actionButton}>
            <Ionicons name="document-text" size={20} color="#000" />
            <Text style={styles.actionText}>Documentation</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <Ionicons name="shield-checkmark" size={20} color="#000" />
            <Text style={styles.actionText}>Security</Text>
          </TouchableOpacity>
        </View>

        {/* Contact Info */}
        <View style={styles.contactCard}>
          <Text style={styles.contactTitle}>Need Immediate Help?</Text>
          <Text style={styles.contactText}>
            Our support team is available 24/7 to assist you with any queries
            or concerns.
          </Text>
          <View style={styles.hoursContainer}>
            <Ionicons name="time" size={16} color="#FFD700" />
            <Text style={styles.hoursText}>Available 24x7</Text>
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
  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 15,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFF',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 14,
    color: '#999',
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 25,
  },
  optionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1A1A1A',
    padding: 18,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#2A2A2A',
  },
  optionIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  optionContent: {
    flex: 1,
  },
  optionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFF',
    marginBottom: 4,
  },
  optionDescription: {
    fontSize: 13,
    color: '#999',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFF',
    marginBottom: 15,
  },
  faqCard: {
    backgroundColor: '#1A1A1A',
    padding: 18,
    borderRadius: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#2A2A2A',
  },
  faqHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  question: {
    fontSize: 15,
    fontWeight: '600',
    color: '#FFF',
    flex: 1,
  },
  quickActions: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 25,
    gap: 12,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFD700',
    paddingVertical: 14,
    borderRadius: 10,
    gap: 8,
  },
  actionText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#000',
  },
  contactCard: {
    backgroundColor: '#1A1A1A',
    marginHorizontal: 20,
    marginBottom: 30,
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#FFD700',
  },
  contactTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFD700',
    marginBottom: 10,
  },
  contactText: {
    fontSize: 14,
    color: '#CCC',
    lineHeight: 20,
    marginBottom: 15,
  },
  hoursContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  hoursText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFD700',
    marginLeft: 8,
  },
});

export default SupportScreen;
