import React, { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, Alert, StyleSheet, View } from 'react-native';
import axios from 'axios';
import * as DocumentPicker from 'expo-document-picker';

import FooterNav from './src/components/FooterNav';
import ErrorReportModal from './src/components/ErrorReportModal';
import HomeTab from './src/screens/HomeTab';
import BooksTab from './src/screens/BooksTab';
import ProfileTab from './src/screens/ProfileTab';
import FolderDetailScreen from './src/screens/FolderDetailScreen';
import ExamScreen from './src/screens/ExamScreen';
import {
  API_BASE_URL,
  STORAGE_KEYS,
  appendLogEntry,
  loadPersistedState,
  normalizeErrorMessage,
  saveJsonValue,
} from './src/services/storage';

export default function App() {
  const [screen, setScreen] = useState('home');
  const [activeTab, setActiveTab] = useState('home');
  const [loading, setLoading] = useState(false);

  const [folders, setFolders] = useState([]);
  const [activeFolder, setActiveFolder] = useState(null);
  const [activeQuestionIndex, setActiveQuestionIndex] = useState(0);

  const [paths, setPaths] = useState({});
  const [currentPath, setCurrentPath] = useState([]);
  const [notes, setNotes] = useState({});
  const [selectedAnswers, setSelectedAnswers] = useState({});

  const [isBottomPanelOpen, setIsBottomPanelOpen] = useState(false);
  const [activeTool, setActiveTool] = useState('pen');

  const [folderFilter, setFolderFilter] = useState('all');
  const [profileName, setProfileName] = useState('');
  const [profileSurname, setProfileSurname] = useState('');

  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [reportTitle, setReportTitle] = useState('');
  const [reportBody, setReportBody] = useState('');

  useEffect(() => {
    initialize();
  }, []);

  const getUserFullName = () => `${profileName} ${profileSurname}`.trim();

  const logSystemError = async (title, error) => {
    try {
      await appendLogEntry({
        type: 'system_error',
        title,
        message: normalizeErrorMessage(error),
        userFullName: getUserFullName(),
      });
    } catch (_) {
      // intentionally silent to avoid recursive log failures
    }
  };

  const initialize = async () => {
    try {
      const persisted = await loadPersistedState();
      setFolders(persisted.folders);
      setPaths(persisted.drawings);
      setNotes(persisted.notes);
      setSelectedAnswers(persisted.answers);
      setProfileName(persisted.profileName);
      setProfileSurname(persisted.profileSurname);
    } catch (error) {
      console.error('Initialization failed:', error);
      void logSystemError('initialize', error);
    }
  };

  const persistFolders = async (value) => {
    setFolders(value);
    try {
      await saveJsonValue(STORAGE_KEYS.folders, value);
    } catch (error) {
      void logSystemError('persistFolders', error);
    }
  };

  const persistDrawings = async (value) => {
    setPaths(value);
    try {
      await saveJsonValue(STORAGE_KEYS.drawings, value);
    } catch (error) {
      void logSystemError('persistDrawings', error);
    }
  };

  const persistNotes = async (value) => {
    setNotes(value);
    try {
      await saveJsonValue(STORAGE_KEYS.notes, value);
    } catch (error) {
      void logSystemError('persistNotes', error);
    }
  };

  const persistAnswers = async (value) => {
    setSelectedAnswers(value);
    try {
      await saveJsonValue(STORAGE_KEYS.answers, value);
    } catch (error) {
      void logSystemError('persistAnswers', error);
    }
  };

  const handleUpload = async (mode) => {
    try {
      const pickResult = await DocumentPicker.getDocumentAsync({
        type: ['application/pdf', 'text/plain'],
        copyToCacheDirectory: true,
      });

      if (pickResult.canceled) return;

      setLoading(true);

      const file = pickResult.assets[0];
      const formData = new FormData();
      formData.append('file', {
        uri: file.uri,
        name: file.name,
        type: file.mimeType || 'application/pdf',
      });

      const response = await axios.post(`${API_BASE_URL}/soru-uret/?mod=${mode}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
        timeout: 120000,
      });

      const createdFolder = response.data;
      if (createdFolder?.sorular?.length) {
        const updated = [createdFolder, ...folders];
        await persistFolders(updated);
        Alert.alert('Basarili', `${createdFolder.sorular.length} soru klasore eklendi.`);
      } else {
        Alert.alert('Uyari', 'Dosyadan uygun soru uretilmedi.');
      }
    } catch (error) {
      console.error('Upload failed:', error);
      void logSystemError('handleUpload', error);
      Alert.alert('Hata', 'Sunucuya ulasilamadi veya soru uretimi basarisiz oldu.');
    } finally {
      setLoading(false);
    }
  };

  const getQuestionKey = (folder, questionIndex) => {
    const question = folder?.sorular?.[questionIndex];
    const folderPart = folder?.paket_adi || 'folder';
    const uploadPart = folder?.uploaded_at || folder?.created_at || 'local';
    const questionPart = question?.id || `question_${questionIndex}`;
    return `${folderPart}_${uploadPart}_${questionPart}`;
  };

  const getQuestionText = (q) => q?.question || q?.soru || 'Soru metni bulunamadi.';

  const getOptions = (q) => {
    if (Array.isArray(q?.options) && q.options.length) return q.options;
    return [q?.A, q?.B, q?.C, q?.D, q?.E].filter(Boolean);
  };

  const onTouchMove = (event) => {
    if (activeTool !== 'pen') return;
    const { locationX, locationY } = event.nativeEvent;
    setCurrentPath((prev) => [...prev, { x: locationX, y: locationY }]);
  };

  const onTouchEnd = () => {
    if (!activeFolder || activeTool !== 'pen' || currentPath.length === 0) return;

    const pathKey = getQuestionKey(activeFolder, activeQuestionIndex);
    const next = { ...paths, [pathKey]: [...(paths[pathKey] || []), currentPath] };
    setCurrentPath([]);
    void persistDrawings(next);
  };

  const clearDrawing = () => {
    if (!activeFolder) return;
    const pathKey = getQuestionKey(activeFolder, activeQuestionIndex);
    const next = { ...paths, [pathKey]: [] };
    void persistDrawings(next);
  };

  const updateNoteForQuestion = (pathKey, value) => {
    const next = { ...notes, [pathKey]: value };
    void persistNotes(next);
  };

  const selectAnswer = (pathKey, optionLetter) => {
    const next = { ...selectedAnswers, [pathKey]: optionLetter };
    void persistAnswers(next);
  };

  const createdQuestionCount = useMemo(
    () => folders.filter((f) => f.mod === 'not').reduce((acc, folder) => acc + (folder?.sorular?.length || 0), 0),
    [folders]
  );

  const submitErrorReport = async () => {
    const title = reportTitle.trim();
    const body = reportBody.trim();

    if (!title || !body) {
      Alert.alert('Eksik alan', 'Baslik ve metin zorunludur.');
      return;
    }

    try {
      await appendLogEntry({
        type: 'user_report',
        title,
        message: body,
        userFullName: getUserFullName(),
      });
      setReportTitle('');
      setReportBody('');
      setIsReportModalOpen(false);
      Alert.alert('Gonderildi', 'Bildirimin alindi.');
    } catch (error) {
      void logSystemError('submitErrorReport', error);
      Alert.alert('Hata', 'Bildirim kaydedilemedi.');
    }
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#6b7280" />
      </View>
    );
  }

  if (screen === 'folder_detail') {
    return (
      <FolderDetailScreen
        folder={activeFolder}
        onBack={() => setScreen('home')}
        onOpenQuestion={(index) => {
          setActiveQuestionIndex(index);
          setActiveTool('pen');
          setIsBottomPanelOpen(false);
          setScreen('exam');
        }}
      />
    );
  }

  if (screen === 'exam') {
    const question = activeFolder?.sorular?.[activeQuestionIndex];
    if (!question) {
      Alert.alert('Hata', 'Soru verisi yuklenemedi.');
      setScreen('home');
      return null;
    }

    const pathKey = getQuestionKey(activeFolder, activeQuestionIndex);
    const totalQuestions = activeFolder?.sorular?.length || 0;

    return (
      <ExamScreen
        question={getQuestionText(question)}
        options={getOptions(question)}
        questionLabel={`Soru ${activeQuestionIndex + 1}`}
        isFirstQuestion={activeQuestionIndex === 0}
        isLastQuestion={activeQuestionIndex === totalQuestions - 1}
        onPrev={() => {
          if (activeQuestionIndex === 0) return;
          setActiveQuestionIndex((prev) => prev - 1);
          setActiveTool('pen');
          setIsBottomPanelOpen(false);
        }}
        onNext={() => {
          if (activeQuestionIndex >= totalQuestions - 1) return;
          setActiveQuestionIndex((prev) => prev + 1);
          setActiveTool('pen');
          setIsBottomPanelOpen(false);
        }}
        onClose={() => setScreen('folder_detail')}
        activeTool={activeTool}
        onChangeTool={setActiveTool}
        isBottomPanelOpen={isBottomPanelOpen}
        onToggleBottomPanel={() => setIsBottomPanelOpen((prev) => !prev)}
        drawingPaths={paths[pathKey] || []}
        currentPath={currentPath}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
        selectedOptionLetter={selectedAnswers[pathKey]}
        onSelectOption={(letter) => selectAnswer(pathKey, letter)}
        noteText={notes[pathKey] || ''}
        onNoteChange={(value) => updateNoteForQuestion(pathKey, value)}
        onClearDrawing={clearDrawing}
      />
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.mainArea}>
        {activeTab === 'home' && <HomeTab onUpload={handleUpload} />}

        {activeTab === 'books' && (
          <BooksTab
            folders={folders}
            filter={folderFilter}
            onFilterChange={setFolderFilter}
            onOpenFolder={(folder) => {
              setActiveFolder(folder);
              setScreen('folder_detail');
            }}
          />
        )}

        {activeTab === 'profile' && (
          <ProfileTab
            fullName={getUserFullName() || 'Ahmet Cetin'}
            createdQuestionCount={createdQuestionCount}
            onOpenReport={() => setIsReportModalOpen(true)}
          />
        )}
      </View>

      <FooterNav activeTab={activeTab} onChange={setActiveTab} />

      <ErrorReportModal
        visible={isReportModalOpen}
        title={reportTitle}
        body={reportBody}
        onChangeTitle={setReportTitle}
        onChangeBody={setReportBody}
        onClose={() => setIsReportModalOpen(false)}
        onSubmit={submitErrorReport}
      />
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
  mainArea: {
    flex: 1,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f4f6f8',
  },
});
