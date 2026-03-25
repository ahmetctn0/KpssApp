import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function HomeTab({ onUpload }) {
  return (
    <View style={styles.tabContent}>
      <Text style={styles.title}>Ana Sayfa</Text>
      <View style={styles.topButtonsRow}>
        <TouchableOpacity style={[styles.mainBtn, styles.softBtn]} onPress={() => onUpload('banka')}>
          <Text style={styles.btnText}>Soru bankasi aktar</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.mainBtn, styles.softBtn]} onPress={() => onUpload('not')}>
          <Text style={styles.btnText}>Soru olustur</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  tabContent: { flex: 1 },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: '#111827',
    marginBottom: 16,
  },
  topButtonsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
    marginBottom: 20,
  },
  mainBtn: {
    flex: 1,
    paddingVertical: 14,
    paddingHorizontal: 10,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#d1d5db',
  },
  softBtn: {
    backgroundColor: '#f9fafb',
  },
  btnText: {
    color: '#374151',
    fontWeight: '700',
    textAlign: 'center',
    fontSize: 13,
  },
});
