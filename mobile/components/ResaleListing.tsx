import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { ResaleListing as ResaleListingType } from '@/lib/types';

interface ResaleListingProps {
  listing: ResaleListingType;
  onPress?: () => void;
}

export default function ResaleListing({ listing, onPress }: ResaleListingProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.status}>
            {listing.status === 'active' ? '🟢' : '🔴'} {listing.status.toUpperCase()}
          </Text>
          <Text style={styles.price}>${listing.asking_price.toFixed(2)}</Text>
        </View>

        {listing.purchase?.event && (
          <View style={styles.details}>
            <Text style={styles.eventName}>{listing.purchase.event.name}</Text>
            {listing.purchase.venue && (
              <Text style={styles.venueName}>{listing.purchase.venue.name}</Text>
            )}
          </View>
        )}

        <Text style={styles.listedDate}>
          Listed: {formatDate(listing.listed_at)}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    marginBottom: 16,
    padding: 16,
  },
  content: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  status: {
    fontSize: 12,
    color: '#999',
    fontWeight: '600',
  },
  price: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#22c55e',
  },
  details: {
    marginBottom: 8,
  },
  eventName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 4,
  },
  venueName: {
    fontSize: 14,
    color: '#007AFF',
  },
  listedDate: {
    fontSize: 12,
    color: '#999',
    marginTop: 8,
  },
});
