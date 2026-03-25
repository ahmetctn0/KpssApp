import * as FileSystem from 'expo-file-system';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const API_BASE_URL = 'http://129.159.28.71:8000';
export const INTERNAL_LOG_FILE = `${FileSystem.documentDirectory}internal_error_logs.txt`;

export const STORAGE_KEYS = {
  folders: '@kpss_folders',
  drawings: '@kpss_drawings',
  notes: '@kpss_notes',
  answers: '@kpss_selected_answers',
  profileName: '@kpss_profile_name',
  profileSurname: '@kpss_profile_surname',
};

const safeRead = async (key) => {
  const value = await AsyncStorage.getItem(key);
  return value ? JSON.parse(value) : null;
};

export const loadPersistedState = async () => {
  const [folders, drawings, notes, answers, profileName, profileSurname] = await Promise.all([
    safeRead(STORAGE_KEYS.folders),
    safeRead(STORAGE_KEYS.drawings),
    safeRead(STORAGE_KEYS.notes),
    safeRead(STORAGE_KEYS.answers),
    AsyncStorage.getItem(STORAGE_KEYS.profileName),
    AsyncStorage.getItem(STORAGE_KEYS.profileSurname),
  ]);

  return {
    folders: folders || [],
    drawings: drawings || {},
    notes: notes || {},
    answers: answers || {},
    profileName: profileName || '',
    profileSurname: profileSurname || '',
  };
};

export const saveJsonValue = async (key, value) => {
  await AsyncStorage.setItem(key, JSON.stringify(value));
};

export const saveTextValue = async (key, value) => {
  await AsyncStorage.setItem(key, value);
};

export const normalizeErrorMessage = (error) => {
  if (!error) return 'Unknown error';
  if (typeof error === 'string') return error;
  if (error?.message) return error.message;
  try {
    return JSON.stringify(error);
  } catch {
    return String(error);
  }
};

export const appendLogEntry = async ({ type, title, message, userFullName }) => {
  const timestamp = new Date().toISOString();
  const line = [
    '----------------------------------------',
    `type: ${type}`,
    `timestamp: ${timestamp}`,
    `user: ${userFullName || 'unknown user'}`,
    `title: ${title}`,
    `message: ${message}`,
    '',
  ].join('\n');

  const oldValue = await FileSystem.readAsStringAsync(INTERNAL_LOG_FILE).catch(() => '');
  await FileSystem.writeAsStringAsync(INTERNAL_LOG_FILE, oldValue + line, {
    encoding: FileSystem.EncodingType.UTF8,
  });
};
