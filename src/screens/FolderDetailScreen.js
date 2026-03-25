import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function FolderDetailScreen({ folder, onBack, onOpenQuestion }) {
  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={onBack} style={styles.backBtn}>
        <Text style={styles.backText}>Geri</Text>
      </TouchableOpacity>

      <Text style={styles.title}>{folder?.paket_adi || 'Soru klasoru'}</Text>

      <ScrollView>
        {folder?.sorular?.map((_, i) => (
          <TouchableOpacity key={`question_${i}`} style={styles.questionListItem} onPress={() => onOpenQuestion(i)}>
            <Text style={styles.questionListText}>Soru {i + 1}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f6f8',
    paddingHorizontal: 20,
    paddingTop: 58,
  },
  backBtn: { marginBottom: 12 },
  backText: {
    color: '#4b5563',
    fontWeight: '700',
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: '#111827',
    marginBottom: 16,
  },
  questionListItem: {
    backgroundColor: '#ffffff',
    padding: 14,
    marginBottom: 8,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  questionListText: {
    fontWeight: '700',
    color: '#111827',
  },
});
