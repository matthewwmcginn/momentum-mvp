import React, { useState } from 'react';
import {
  StyleSheet,
  ScrollView,
  View,
  Text,
  TouchableOpacity,
  Modal,
} from 'react-native';
import QRCodeDisplay from '@/components/QRCodeDisplay';
import { mockCoverPurchases } from '@/lib/mockData';
import { CoverPurchase } from '@/lib/types';

export default function MyCoversScreen() {
  const [selectedPurchase, setSelectedPurchase] = useState<CoverPurchase | null>(
    null
  );

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return '#22c55e';
      case 'pending':
        return '#eab308';
      case 'used':
        return '#999';
      case 'refunded':
        return '#ef4444';
      default:
        return '#999';
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>My Covers</Text>
          <Text style={styles.subtitle}>
            Your purchased cover tickets
          </Text>
        </View>

        {mockCoverPurchases.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>No covers purchased yet</Text>
            <Text style={styles.emptySubtext}>
              Browse the marketplace to buy cover for events
            </Text>
          </View>
        ) : (
          mockCoverPurchases.map((purchase) => (
            <TouchableOpacity
              key={purchase.id}
              style={styles.card}
              onPress={() => setSelectedPurchase(purchase)}
              activeOpacity={0.7}
            >
              <View style={styles.cardHeader}>
                <Text style={styles.eventName}>
                  {purchase.event?.name || 'Event'}
                </Text>
                <View
                  style={[
                    styles.statusBadge,
                    { backgroundColor: getStatusColor(purchase.status) },
                  ]}
                >
                  <Text style={styles.statusText}>
                    {purchase.status.toUpperCase()}
                  </Text>
                </View>
              </View>

              {purchase.venue && (
                <Text style={styles.venueName}>{purchase.venue.name}</Text>
              )}

              <View style={styles.details}>
                <Text style={styles.detailText}>
                  Quantity: {purchase.quantity}
                </Text>
                <Text style={styles.detailText}>
                  Total: ${purchase.total_price.toFixed(2)}
                </Text>
              </View>

              <Text style={styles.purchaseDate}>
                Purchased: {formatDate(purchase.purchase_date)}
              </Text>

              {purchase.status === 'confirmed' && (
                <TouchableOpacity
                  style={styles.viewQRButton}
                  onPress={() => setSelectedPurchase(purchase)}
                >
                  <Text style={styles.viewQRText}>View QR Code</Text>
                </TouchableOpacity>
              )}
            </TouchableOpacity>
          ))
        )}
      </ScrollView>

      {/* QR Code Modal */}
      <Modal
        visible={selectedPurchase !== null}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setSelectedPurchase(null)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setSelectedPurchase(null)}
            >
              <Text style={styles.closeButtonText}>✕</Text>
            </TouchableOpacity>

            {selectedPurchase && (
              <QRCodeDisplay
                qrCode={selectedPurchase.qr_code || 'NO_QR_CODE'}
                eventName={selectedPurchase.event?.name || 'Event'}
                venueName={selectedPurchase.venue?.name || 'Venue'}
              />
            )}
          </View>
        </View>
      </Modal>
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
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 18,
    color: '#fff',
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
  },
  card: {
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  eventName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    flex: 1,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '600',
  },
  venueName: {
    fontSize: 16,
    color: '#007AFF',
    marginBottom: 12,
  },
  details: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  detailText: {
    fontSize: 14,
    color: '#fff',
  },
  purchaseDate: {
    fontSize: 12,
    color: '#999',
    marginTop: 8,
  },
  viewQRButton: {
    backgroundColor: '#007AFF',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
    marginTop: 12,
  },
  viewQRText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '90%',
    maxWidth: 400,
  },
  closeButton: {
    alignSelf: 'flex-end',
    padding: 12,
    marginBottom: 16,
  },
  closeButtonText: {
    color: '#fff',
    fontSize: 32,
    fontWeight: '300',
  },
});
