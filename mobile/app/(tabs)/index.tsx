import React from 'react';
import { StyleSheet, ScrollView, View, Text } from 'react-native';
import VenueCard from '@/components/VenueCard';
import { mockVenuesWithLockIns } from '@/lib/mockData';

export default function SocialMapScreen() {
  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>Social Map</Text>
          <Text style={styles.subtitle}>
            See where the action is and where your friends are hanging out
          </Text>
        </View>

        {mockVenuesWithLockIns.map((venue) => (
          <VenueCard
            key={venue.id}
            venue={venue}
            onPress={() => console.log('Venue pressed:', venue.name)}
          />
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 16,
  },
  header: {
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#999',
  },
});
