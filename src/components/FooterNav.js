import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Feather } from '@expo/vector-icons';

export default function FooterNav({ activeTab, onChange }) {
  return (
    <View style={styles.footerNav}>
      <TouchableOpacity style={styles.footerItem} onPress={() => onChange('home')}>
        <Feather name="home" size={18} color={activeTab === 'home' ? '#4b5563' : '#6b7280'} />
        <Text style={activeTab === 'home' ? styles.footerTextActive : styles.footerText}>Ev</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.footerItem} onPress={() => onChange('books')}>
        <Feather name="book-open" size={18} color={activeTab === 'books' ? '#4b5563' : '#6b7280'} />
        <Text style={activeTab === 'books' ? styles.footerTextActive : styles.footerText}>Kitap</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.footerItem} onPress={() => onChange('profile')}>
        <Feather name="user" size={18} color={activeTab === 'profile' ? '#4b5563' : '#6b7280'} />
        <Text style={activeTab === 'profile' ? styles.footerTextActive : styles.footerText}>Profil</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  footerNav: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: '#d1d5db',
    paddingTop: 8,
    paddingBottom: 10,
    backgroundColor: '#ffffff',
    marginHorizontal: -20,
    paddingHorizontal: 12,
  },
  footerItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  footerText: {
    fontSize: 12,
    color: '#6b7280',
    fontWeight: '600',
  },
  footerTextActive: {
    fontSize: 12,
    color: '#4b5563',
    fontWeight: '700',
  },
});
