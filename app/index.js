import React, { useEffect, useState } from 'react';
import { View, Text, Platform, StatusBar } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LinearGradient } from 'expo-linear-gradient';
import styles from '../components/styles';
import TipsScreen from '../components/tipsScreen';
import ContactsScreen from '../components/contactsScreen';
import TabBar from '../components/tabBar';
import SosScreen from '../components/sosScreen';
import Header from '../components/sosScreen_header';

const theme = {
  primary: '#E91E63', 
  primaryDark: '#AD1457', 
  primaryLight: '#F8BBD0', 
  bg: '#FFF0F5',
  text: '#2D2A2E',
  white: '#FFFFFF',
  danger: '#D81B60',
  success: '#00A676',
};

const STORAGE_KEY = 'WOMEN';

export default function App() {
  const [tab, setTab] = useState('SOS');
  const [contacts, setContacts] = useState([]);
  const [loadingContacts, setLoadingContacts] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw) setContacts(JSON.parse(raw));
      } catch (e) {
        console.warn('Failed to load contacts', e);
      } finally {
        setLoadingContacts(false);
      }
    })();
  }, []);


  const setAndPersistContacts = async (list) => {
    setContacts(list);
    try { await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(list)); } catch {}
  };

  return (
    <LinearGradient colors={[theme.primaryLight, '#FFE4EC']} style={{ flex: 1 }}>
      <StatusBar barStyle={Platform.OS === 'ios' ? 'dark-content' : 'light-content'} backgroundColor={theme.primary} />
      <View style={styles.container}>
        <Header/>

        {tab === 'SOS' && (
          <SosScreen contacts={contacts} />
        )}
        {tab === 'Contacts' && (
          <ContactsScreen contacts={contacts} setContacts={setAndPersistContacts} loading={loadingContacts} />
        )}
        {tab === 'Tips' && (<TipsScreen />)}

        <TabBar tab={tab} setTab={setTab} />
      </View>
    </LinearGradient>
  );
}
