import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function BooksTab({ folders, filter, onFilterChange, onOpenFolder }) {
  const filteredFolders = (() => {
    if (filter === 'all') return folders;
    if (filter === 'banka') return folders.filter((f) => f.mod === 'banka');
    if (filter === 'not') return folders.filter((f) => f.mod === 'not');
    return folders;
  })();

  return (
    <View style={styles.tabContent}>
      <Text style={styles.title}>Soru Klasorleri</Text>

      <View style={styles.filterRow}>
        <TouchableOpacity style={[styles.filterBtn, filter === 'all' && styles.active]} onPress={() => onFilterChange('all')}>
          <Text style={filter === 'all' ? styles.activeText : styles.filterText}>Tumu</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.filterBtn, filter === 'banka' && styles.active]} onPress={() => onFilterChange('banka')}>
          <Text style={filter === 'banka' ? styles.activeText : styles.filterText}>Soru bankasi</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.filterBtn, filter === 'not' && styles.active]} onPress={() => onFilterChange('not')}>
          <Text style={filter === 'not' ? styles.activeText : styles.filterText}>Soru olusturma</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        {filteredFolders.length === 0 ? (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyText}>Filtreye uygun klasor yok.</Text>
          </View>
        ) : (
          filteredFolders.map((item, index) => (
            <TouchableOpacity key={`${item.paket_adi || 'paket'}_${index}`} style={styles.folderCard} onPress={() => onOpenFolder(item)}>
              <Text style={styles.folderTitle}>{item.paket_adi || `Klasor ${index + 1}`}</Text>
              <Text style={styles.folderDetail}>{item.sorular?.length || 0} soru mevcut</Text>
              <Text style={styles.folderTypeText}>Tur: {item.mod === 'banka' ? 'Soru bankasi' : 'Soru olusturma'}</Text>
            </TouchableOpacity>
          ))
        )}
      </ScrollView>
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
  filterRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12,
  },
  filterBtn: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: 'center',
    backgroundColor: '#ffffff',
  },
  active: {
    borderColor: '#9ca3af',
    backgroundColor: '#f3f4f6',
  },
  filterText: {
    color: '#6b7280',
    fontWeight: '600',
    fontSize: 12,
  },
  activeText: {
    color: '#374151',
    fontWeight: '700',
    fontSize: 12,
  },
  scroll: { flex: 1 },
  scrollContent: { paddingBottom: 30 },
  emptyCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  emptyText: { color: '#6b7280' },
  folderCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 15,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  folderTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
  },
  folderDetail: {
    marginTop: 4,
    color: '#6b7280',
    fontSize: 13,
  },
  folderTypeText: {
    marginTop: 4,
    color: '#4b5563',
    fontSize: 12,
    fontWeight: '700',
  },
});
