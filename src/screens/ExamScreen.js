import React from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Path, Svg } from 'react-native-svg';
import { Feather } from '@expo/vector-icons';

export default function ExamScreen({
  question,
  options,
  questionLabel,
  isFirstQuestion,
  isLastQuestion,
  onPrev,
  onNext,
  onClose,
  activeTool,
  onChangeTool,
  isBottomPanelOpen,
  onToggleBottomPanel,
  drawingPaths,
  currentPath,
  onTouchMove,
  onTouchEnd,
  selectedOptionLetter,
  onSelectOption,
  noteText,
  onNoteChange,
  onClearDrawing,
}) {
  const helperOptions = ['A', 'B', 'C', 'D', 'E'];

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.header}>
        <TouchableOpacity onPress={onPrev} disabled={isFirstQuestion} style={[styles.navArrowBtn, isFirstQuestion && styles.disabled]}>
          <Text style={styles.navArrowText}>{'<'}</Text>
        </TouchableOpacity>

        <Text style={styles.headerTitle}>{questionLabel}</Text>

        <TouchableOpacity onPress={onNext} disabled={isLastQuestion} style={[styles.navArrowBtn, isLastQuestion && styles.disabled]}>
          <Text style={styles.navArrowText}>{'>'}</Text>
        </TouchableOpacity>
      </View>

      <View
        style={styles.questionArea}
        onStartShouldSetResponder={() => activeTool === 'pen'}
        onResponderMove={onTouchMove}
        onResponderRelease={onTouchEnd}
      >
        <Svg style={StyleSheet.absoluteFill}>
          {drawingPaths.map((path, i) => (
            <Path
              key={`saved_${i}`}
              d={`M ${path.map((p) => `${p.x} ${p.y}`).join(' L ')}`}
              stroke="#6b7280"
              strokeWidth="2"
              fill="none"
            />
          ))}
          <Path
            d={`M ${currentPath.map((p) => `${p.x} ${p.y}`).join(' L ')}`}
            stroke="#6b7280"
            strokeWidth="2"
            fill="none"
          />
        </Svg>

        <ScrollView>
          <Text style={styles.questionText}>{question}</Text>

          {options.map((option, index) => {
            const optionLetter = String.fromCharCode(65 + index);
            const isSelected = selectedOptionLetter === optionLetter;
            return (
              <View key={`option_${index}`} style={[styles.optionBtn, isSelected && styles.optionBtnSelected]}>
                <Text style={isSelected ? styles.optionTextSelected : undefined}>{optionLetter}) {option}</Text>
              </View>
            );
          })}
        </ScrollView>
      </View>

      <View style={styles.bottomPanel}>
        <TouchableOpacity style={styles.panelToggle} onPress={onToggleBottomPanel}>
          <Text style={styles.panelToggleIcon}>{isBottomPanelOpen ? 'v' : '^'}</Text>
        </TouchableOpacity>

        {isBottomPanelOpen && (
          <View style={styles.panelBody}>
            <View style={styles.toolsRow}>
              <TouchableOpacity style={[styles.toolButton, activeTool === 'pen' && styles.toolButtonActive]} onPress={() => onChangeTool('pen')}>
                <Feather name="edit-3" size={16} color="#6b7280" />
                <Text style={styles.toolButtonText}>Kalem</Text>
              </TouchableOpacity>

              <TouchableOpacity style={[styles.toolButton, activeTool === 'text' && styles.toolButtonActive]} onPress={() => onChangeTool('text')}>
                <Feather name="type" size={16} color="#6b7280" />
                <Text style={styles.toolButtonText}>Metin</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.optionHelperRow}>
              {helperOptions.map((letter) => (
                <TouchableOpacity
                  key={letter}
                  style={[styles.optionHelperBtn, selectedOptionLetter === letter && styles.optionHelperBtnActive]}
                  onPress={() => onSelectOption(letter)}
                >
                  <Text style={selectedOptionLetter === letter ? styles.optionHelperTextActive : styles.optionHelperText}>{letter}</Text>
                </TouchableOpacity>
              ))}
            </View>

            {activeTool === 'pen' ? (
              <TouchableOpacity style={styles.clearDrawBtn} onPress={onClearDrawing}>
                <Text style={styles.clearDrawBtnText}>Cizimi temizle</Text>
              </TouchableOpacity>
            ) : (
              <TextInput
                value={noteText}
                onChangeText={onNoteChange}
                placeholder="Bu soru icin notunu yaz..."
                multiline
                style={styles.noteInput}
              />
            )}
          </View>
        )}
      </View>

      <TouchableOpacity style={styles.exitExamBtn} onPress={onClose}>
        <Text style={styles.exitExamText}>Listeye don</Text>
      </TouchableOpacity>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f6f8',
    paddingHorizontal: 20,
    paddingTop: 58,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  headerTitle: {
    fontWeight: '700',
    fontSize: 16,
    color: '#111827',
  },
  navArrowBtn: {
    width: 40,
    height: 32,
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ffffff',
  },
  disabled: { opacity: 0.35 },
  navArrowText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#4b5563',
  },
  questionArea: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderRadius: 15,
    padding: 15,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    overflow: 'hidden',
  },
  questionText: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 20,
    color: '#111827',
  },
  optionBtn: {
    padding: 12,
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 8,
    marginBottom: 10,
    backgroundColor: '#f9fafb',
  },
  optionBtnSelected: {
    borderColor: '#9ca3af',
    backgroundColor: '#f3f4f6',
  },
  optionTextSelected: {
    color: '#374151',
    fontWeight: '700',
  },
  bottomPanel: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 14,
    marginTop: 10,
    marginBottom: 10,
    overflow: 'hidden',
  },
  panelToggle: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    backgroundColor: '#f3f4f6',
  },
  panelToggleIcon: {
    fontSize: 18,
    color: '#6b7280',
    fontWeight: '700',
  },
  panelBody: { padding: 12 },
  toolsRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 12,
  },
  toolButton: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f9fafb',
    gap: 4,
  },
  toolButtonActive: {
    borderColor: '#9ca3af',
    backgroundColor: '#f3f4f6',
  },
  toolButtonText: {
    fontWeight: '700',
    color: '#4b5563',
  },
  optionHelperRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  optionHelperBtn: {
    width: 48,
    height: 40,
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f9fafb',
  },
  optionHelperBtnActive: {
    borderColor: '#9ca3af',
    backgroundColor: '#f3f4f6',
  },
  optionHelperText: {
    fontWeight: '700',
    color: '#6b7280',
  },
  optionHelperTextActive: {
    fontWeight: '800',
    color: '#374151',
  },
  noteInput: {
    minHeight: 90,
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 10,
    padding: 10,
    textAlignVertical: 'top',
    backgroundColor: '#f9fafb',
  },
  clearDrawBtn: {
    borderWidth: 1,
    borderColor: '#9ca3af',
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: 'center',
    backgroundColor: '#f3f4f6',
  },
  clearDrawBtnText: {
    color: '#374151',
    fontWeight: '700',
  },
  exitExamBtn: {
    marginBottom: 10,
    backgroundColor: '#e5e7eb',
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: 'center',
  },
  exitExamText: {
    color: '#374151',
    fontWeight: '700',
  },
});
