import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { VenueWithLockIns, MomentumRating } from '@/lib/types';

interface VenueCardProps {
  venue: VenueWithLockIns;
  onPress?: () => void;
}

export default function VenueCard({ venue, onPress }: VenueCardProps) {
  const getMomentumColor = (rating: MomentumRating) => {
    switch (rating) {
      case 'high':
        return '#22c55e';
      case 'medium':
        return '#eab308';
      case 'low':
        return '#ef4444';
    }
  };

  const getMomentumLabel = (rating: MomentumRating) => {
    return rating.charAt(0).toUpperCase() + rating.slice(1);
  };

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
      {venue.image_url && (
        <Image source={{ uri: venue.image_url }} style={styles.image} />
      )}
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.name}>{venue.name}</Text>
          <View
            style={[
              styles.momentumBadge,
              { backgroundColor: getMomentumColor(venue.momentum_rating) },
            ]}
          >
            <Text style={styles.momentumText}>
              {getMomentumLabel(venue.momentum_rating)}
            </Text>
          </View>
        </View>

        <Text style={styles.address}>
          {venue.address}, {venue.city}
        </Text>

        <View style={styles.stats}>
          <Text style={styles.lockInCount}>
            🔒 {venue.active_lock_ins_count} lock-ins today
          </Text>
        </View>

        {venue.friends_checked_in.length > 0 && (
          <View style={styles.friends}>
            <Text style={styles.friendsLabel}>Friends here:</Text>
            <Text style={styles.friendsList}>
              {venue.friends_checked_in.map((f) => f.name).join(', ')}
            </Text>
          </View>
        )}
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  name: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    flex: 1,
  },
  momentumBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  momentumText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  address: {
    fontSize: 14,
    color: '#999',
    marginBottom: 12,
  },
  stats: {
    marginBottom: 8,
  },
  lockInCount: {
    fontSize: 14,
    color: '#fff',
  },
  friends: {
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#333',
  },
  friendsLabel: {
    fontSize: 12,
    color: '#999',
    marginBottom: 4,
  },
  friendsList: {
    fontSize: 14,
    color: '#007AFF',
    fontWeight: '500',
  },
});
