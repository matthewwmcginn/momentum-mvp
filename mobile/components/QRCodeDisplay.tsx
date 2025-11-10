import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface QRCodeDisplayProps {
  qrCode: string;
  eventName: string;
  venueName: string;
}

export default function QRCodeDisplay({
  qrCode,
  eventName,
  venueName,
}: QRCodeDisplayProps) {
  return (
    <View style={styles.container}>
      <View style={styles.qrPlaceholder}>
        <Text style={styles.qrText}>QR CODE</Text>
        <Text style={styles.qrSubtext}>{qrCode}</Text>
      </View>

      <View style={styles.info}>
        <Text style={styles.eventName}>{eventName}</Text>
        <Text style={styles.venueName}>{venueName}</Text>
      </View>

      <Text style={styles.instructions}>
        Show this QR code at the venue entrance
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
  },
  qrPlaceholder: {
    width: 200,
    height: 200,
    backgroundColor: '#fff',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  qrText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 8,
  },
  qrSubtext: {
    fontSize: 10,
    color: '#666',
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  info: {
    alignItems: 'center',
    marginBottom: 16,
  },
  eventName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  venueName: {
    fontSize: 16,
    color: '#007AFF',
  },
  instructions: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
  },
});
