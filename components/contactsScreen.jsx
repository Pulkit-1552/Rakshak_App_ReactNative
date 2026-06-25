import { useState } from "react";
import { Alert, FlatList, Text, TextInput, TouchableOpacity, View } from "react-native";
import styles from "./styles";

export default function ContactsScreen({ contacts, setContacts, loading }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  const addContact = () => {
    if (!name.trim() || !phone.trim())
       return Alert.alert('Missing info', 'Enter both name and phone.');

    if (!/^\+?[0-9]{7,15}$/.test(phone.trim()))
       return Alert.alert('Invalid number', 'Enter a valid phone number.');

    if (contacts.length >= 5)
       return Alert.alert('Limit reached', 'You can save up to 5 contacts.');
      
    const item = { id: Date.now().toString(), name: name.trim(), phone: phone.trim(), primary: contacts.length === 0 };
    setContacts([item, ...contacts]);
    setName(''); setPhone('');
  };

  const remove = (id) => {
    Alert.alert('Remove contact?', 'This cannot be undone.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Remove', style: 'destructive', onPress: () => setContacts(contacts.filter(c => c.id !== id)) }
    ]);
  };
  const makePrimary = (id) => {
    setContacts(contacts.map(c => ({ ...c, primary: c.id === id })));
  };

  return (
    <View style={styles.screen}>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Emergency Contacts</Text>
        <View style={styles.formRow}>
          <TextInput placeholder="Name" placeholderTextColor="#8A8A8A" style={styles.input} value={name} onChangeText={setName} />
          <TextInput placeholder="Phone (+91...)" placeholderTextColor="#8A8A8A" keyboardType="phone-pad" style={styles.input} value={phone} onChangeText={setPhone} />
          <TouchableOpacity style={styles.addBtn} onPress={addContact}>
            <Text style={styles.addBtnText}>Add</Text>
          </TouchableOpacity>
        </View>
        {loading ? (
          <Text style={{ color: theme.text, opacity: 0.7 }}>Loading…</Text>
        ) : contacts.length === 0 ? (
          <Text style={styles.warnText}>No contacts yet. Add at least one.</Text>
        ) : (
          <FlatList
            data={contacts}
            keyExtractor={(item) => item.id}
            style={{ marginTop: 8 }}
            renderItem={({ item }) => (
              <View style={styles.contactRow}>
                <View>
                  <Text style={styles.contactName}>{item.name} {item.primary ? '⭐' : ''}</Text>
                  <Text style={styles.contactPhone}>{item.phone}</Text>
                </View>
                <View style={{ flexDirection: 'row', gap: 8 }}>
                  {!item.primary && (
                    <TouchableOpacity style={styles.secondaryBtn} onPress={() => makePrimary(item.id)}>
                      <Text style={styles.secondaryBtnText}>Make Primary</Text>
                    </TouchableOpacity>
                  )}
                  <TouchableOpacity style={styles.deleteBtn} onPress={() => remove(item.id)}>
                    <Text style={styles.deleteText}>Delete</Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}
          />
        )}
      </View>
    </View>
  );
}
