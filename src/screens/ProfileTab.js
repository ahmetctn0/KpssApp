import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function ProfileTab({
  fullName,
  createdQuestionCount,
  onOpenReport,
}) {
  return (
    <ScrollView style={styles.tabContent} contentContainerStyle={styles.profileContent}>
      <Text style={styles.title}>Profil</Text>
      <Text style={styles.fullNameText}>{fullName}</Text>

      <View style={styles.statsCard}>
        <Text style={styles.statsTitle}>Olusturdugum soru</Text>
        <Text style={styles.statsValue}>{createdQuestionCount}</Text>
      </View>

      <TouchableOpacity style={styles.reportBtn} onPress={onOpenReport}>
        <Text style={styles.reportBtnText}>Hata bildir</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  tabContent: { flex: 1 },
  profileContent: { paddingBottom: 28 },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: '#111827',
    marginBottom: 16,
  },
  fullNameText: {
    fontSize: 22,
    fontWeight: '800',
    color: '#374151',
    marginBottom: 16,
  },
  statsCard: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 12,
    padding: 14,
    marginBottom: 14,
  },
  statsTitle: {
    color: '#6b7280',
    fontWeight: '700',
    fontSize: 13,
  },
  statsValue: {
    marginTop: 4,
    color: '#111827',
    fontWeight: '800',
    fontSize: 24,
  },
  reportBtn: {
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
    backgroundColor: '#f3f4f6',
    borderWidth: 1,
    borderColor: '#d1d5db',
  },
  reportBtnText: {
    color: '#374151',
    fontWeight: '700',
  },
});
