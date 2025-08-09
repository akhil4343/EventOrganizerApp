// app/favorites.js
import { useRouter } from 'expo-router';
import { collection, doc, getDocs, updateDoc } from 'firebase/firestore';
import { useEffect, useState } from 'react';
import { Alert, Button, FlatList, StyleSheet, Text, View } from 'react-native';
import { db } from '../firebaseConfig';

export default function FavoritesScreen() {
  const [favorites, setFavorites] = useState([]);
  const router = useRouter();

  const fetchFavorites = async () => {
    try {
      const snapshot = await getDocs(collection(db, 'events'));
      const allEvents = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      const favs = allEvents.filter(event => event.isFavorite === true);
      setFavorites(favs);
    } catch (err) {
      console.error(err);
    }
  };

  const removeFavorite = async (event) => {
    Alert.alert("Remove Favorite", "Are you sure?", [
      { text: "Cancel" },
      {
        text: "Remove",
        onPress: async () => {
          await updateDoc(doc(db, 'events', event.id), {
            isFavorite: false,
          });
          fetchFavorites();
        },
      },
    ]);
  };

  useEffect(() => {
    fetchFavorites();
  }, []);

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.title}>{item.title}</Text>
      <Text>{item.description}</Text>
      <Text style={styles.date}>{item.date}</Text>
      <Button title="Remove Favorite" color="red" onPress={() => removeFavorite(item)} />
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Favorite Events</Text>
      <FlatList
        data={favorites}
        renderItem={renderItem}
        keyExtractor={item => item.id}
      />
      <Button title="Back to Dashboard" onPress={() => router.replace('/dashboard')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, flex: 1 },
  heading: { fontSize: 24, marginBottom: 10, textAlign: 'center' },
  card: { padding: 15, backgroundColor: '#f2f2f2', borderRadius: 8, marginBottom: 10 },
  title: { fontSize: 18, fontWeight: 'bold' },
  date: { fontStyle: 'italic', marginTop: 5 },
});
