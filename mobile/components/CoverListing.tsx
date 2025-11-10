import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { CoverEvent } from '@/lib/types';

interface CoverListingProps {
  event: CoverEvent;
  onPress?: () => void;
}

export default function CoverListing({ event, onPress }: CoverListingProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const formatTime = (timeString: string) => {
    const [hours, minutes] = timeString.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
  };

  const getLowestPrice = () => {
    if (!event.price_tiers || event.price_tiers.length === 0) return null;
    return Math.min(...event.price_tiers.map((tier) => tier.price));
  };

  const lowestPrice = getLowestPrice();

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
      {event.image_url && (
        <Image source={{ uri: event.image_url }} style={styles.image} />
      )}
      <View style={styles.content}>
        <Text style={styles.eventName}>{event.name}</Text>

        {event.venue && (
          <Text style={styles.venueName}>{event.venue.name}</Text>
        )}

        <View style={styles.details}>
          <Text style={styles.date}>📅 {formatDate(event.date)}</Text>
          <Text style={styles.time}>
            🕐 {formatTime(event.start_time)}
            {event.end_time && ` - ${formatTime(event.end_time)}`}
          </Text>
        </View>

        {event.description && (
          <Text style={styles.description} numberOfLines={2}>
            {event.description}
          </Text>
        )}

        <View style={styles.footer}>
          {lowestPrice !== null && (
            <Text style={styles.price}>From ${lowestPrice.toFixed(2)}</Text>
          )}
          {event.price_tiers && event.price_tiers.length > 0 && (
            <Text style={styles.availability}>
              {event.price_tiers.length} tier
              {event.price_tiers.length > 1 ? 's' : ''} available
            </Text>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    marginBottom: 16,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: 150,
    resizeMode: 'cover',
  },
  content: {
    padding: 16,
  },
  eventName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  venueName: {
    fontSize: 16,
    color: '#007AFF',
    marginBottom: 12,
  },
  details: {
    marginBottom: 8,
  },
  date: {
    fontSize: 14,
    color: '#fff',
    marginBottom: 4,
  },
  time: {
    fontSize: 14,
    color: '#fff',
  },
  description: {
    fontSize: 14,
    color: '#999',
    marginTop: 8,
    marginBottom: 12,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#333',
  },
  price: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#22c55e',
  },
  availability: {
    fontSize: 12,
    color: '#999',
  },
});
