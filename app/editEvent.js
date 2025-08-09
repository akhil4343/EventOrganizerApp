// app/editEvent.js
import { useLocalSearchParams, useRouter } from 'expo-router';
import { doc, updateDoc } from 'firebase/firestore';
import { useState } from 'react';
import { Alert, Button, StyleSheet, Text, TextInput, View } from 'react-native';
import { db } from '../firebaseConfig';

export default function EditEventScreen() {
  const router = useRouter();
  const { id, title: initialTitle, description: initialDescription, date: initialDate } = useLocalSearchParams();

  const [title, setTitle] = useState(initialTitle || '');
  const [description, setDescription] = useState(initialDescription || '');
  const [date, setDate] = useState(initialDate || '');

  const handleUpdate = async () => {
    if (!title || !description || !date) {
      Alert.alert('Error', 'Please fill all fields.');
      return;
    }

    try {
      const eventRef = doc(db, 'events', id);
      await updateDoc(eventRef, { title, description, date });
      Alert.alert('Success', 'Event updated successfully!');
      router.replace('/dashboard');
    } catch (err) {
      Alert.alert('Error', err.message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Edit Event</Text>
      <TextInput style={styles.input} placeholder="Title" value={title} onChangeText={setTitle} />
      <TextInput style={styles.input} placeholder="Description" value={description} onChangeText={setDescription} />
      <TextInput style={styles.input} placeholder="Date" value={date} onChangeText={setDate} />
      <Button title="Update Event" onPress={handleUpdate} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  heading: { fontSize: 22, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 10, borderRadius: 5, marginBottom: 10 },
});
