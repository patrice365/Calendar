import AsyncStorage from '@react-native-async-storage/async-storage';

// ACCOUNTS
export const getAccounts = async () => {
  const data = await AsyncStorage.getItem('accounts');
  return data ? JSON.parse(data) : [];
};

export const saveAccounts = async (accounts) => {
  await AsyncStorage.setItem('accounts', JSON.stringify(accounts));
};

// DAY SELECTIONS
export const getDaySelections = async () => {
  const data = await AsyncStorage.getItem('daySelections');
  return data ? JSON.parse(data) : {};
};

export const saveDaySelections = async (selections) => {
  await AsyncStorage.setItem('daySelections', JSON.stringify(selections));
};

// NOTES
export const getNote = async (dateKey, accountId) => {
  const key = `note_${dateKey}_${accountId}`;
  return await AsyncStorage.getItem(key);
};

export const saveNote = async (dateKey, accountId, text) => {
  const key = `note_${dateKey}_${accountId}`;
  await AsyncStorage.setItem(key, text);
};