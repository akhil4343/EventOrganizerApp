// app/dashboard.js
import { useRouter } from 'expo-router';
import { signOut } from 'firebase/auth';
import { collection, deleteDoc, doc, onSnapshot, query, updateDoc, where } from 'firebase/firestore';
import { useEffect, useState } from 'react';
import { Alert, Button, FlatList, StyleSheet, Switch, Text, View } from 'react-native';
import { auth, db } from '../firebaseConfig';

export default function DashboardScreen() {
  const router = useRouter();
  const [events, setEvents] = useState([]);
  const [onlyMine, setOnlyMine] = useState(false);

  useEffect(() => {
    const col = collection(db, 'events');
    const q = onlyMine && auth.currentUser
      ? query(col, where('createdBy', '==', auth.currentUser.uid))
      : col;

    const unsub = onSnapshot(q, (snap) => {
      const data = snap.docs.map(d => ({ id: d.id, ...d.data() }));
      setEvents(data);
    }, (err) => console.error(err));

    return () => unsub();
  }, [onlyMine]);

  const handleLogout = () => signOut(auth).then(() => router.replace('/login'));

  const handleDelete = (eventId) => {
    Alert.alert('Confirm Delete', 'Are you sure you want to delete this event?', [
      { text: 'Cancel' },
      { text: 'Delete', style: 'destructive', onPress: async () => {
          await deleteDoc(doc(db, 'events', eventId));
        }
      },
    ]);
  };

  const toggleFavorite = async (event) => {
    await updateDoc(doc(db, 'events', event.id), { isFavorite: !event.isFavorite });
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.title}>{item.title}</Text>
      <Text>{item.description}</Text>
      <Text style={styles.date}>{item.date}</Text>
      <Button title={item.isFavorite ? '★ Unfavorite' : '☆ Favorite'} onPress={() => toggleFavorite(item)} />

      {item.createdBy === auth.currentUser?.uid && (
        <>
          <Button
            title="Edit"
            onPress={() =>
              router.push({
                pathname: '/editEvent',
                params: { id: item.id, title: item.title, description: item.description, date: item.date },
              })
            }
          />
          <Button title="Delete" color="red" onPress={() => handleDelete(item.id)} />
        </>
      )}
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Event Dashboard</Text>

      <View style={styles.filterRow}>
        <Text style={{ fontWeight: '600' }}>Show only my events</Text>
        <Switch value={onlyMine} onValueChange={setOnlyMine} />
      </View>

      <FlatList data={events} renderItem={renderItem} keyExtractor={(item) => item.id} />

      <View style={styles.footer}>
        <Button title="Create Event" onPress={() => router.push('/createEvent')} />
        <Button title="View Favorites" onPress={() => router.push('/favorites')} />
        <Button title="Logout" onPress={handleLogout} color="gray" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, flex: 1 },
  heading: { fontSize: 22, fontWeight: 'bold', marginBottom: 10, textAlign: 'center' },
  filterRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  card: { padding: 15, backgroundColor: '#f2f2f2', borderRadius: 8, marginBottom: 10, borderColor: '#ccc', borderWidth: 1 },
  title: { fontSize: 18, fontWeight: 'bold' },
  date: { fontStyle: 'italic', marginTop: 5 },
  footer: { marginTop: 10, flexDirection: 'row', justifyContent: 'space-around' },
});
