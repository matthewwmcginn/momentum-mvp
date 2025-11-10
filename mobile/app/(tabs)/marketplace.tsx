import React from 'react';
import { StyleSheet, ScrollView, View, Text } from 'react-native';
import CoverListing from '@/components/CoverListing';
import { mockCoverEvents } from '@/lib/mockData';

export default function MarketplaceScreen() {
  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>Marketplace</Text>
          <Text style={styles.subtitle}>
            Browse and purchase cover for upcoming events
          </Text>
        </View>

        {mockCoverEvents.map((event) => (
          <CoverListing
            key={event.id}
            event={event}
            onPress={() => console.log('Event pressed:', event.name)}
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
