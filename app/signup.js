// app/signup.js
import { useRouter } from 'expo-router';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { useState } from 'react';
import { Alert, Button, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { auth } from '../firebaseConfig';

export default function SignUpScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [secure, setSecure] = useState(true);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSignUp = async () => {
    const trimmedEmail = email.trim();
    const trimmedPassword = password.trim();
    const emailOk = /\S+@\S+\.\S+/.test(trimmedEmail);

    if (!trimmedEmail || !trimmedPassword) {
      Alert.alert('Error', 'Please enter both email and password.');
      return;
    }
    if (!emailOk) {
      Alert.alert('Invalid Email', 'Please enter a valid email address.');
      return;
    }
    if (trimmedPassword.length < 6) {
      Alert.alert('Weak Password', 'Password must be at least 6 characters.');
      return;
    }

    try {
      setLoading(true);
      await createUserWithEmailAndPassword(auth, trimmedEmail, trimmedPassword);
      Alert.alert('Success', 'Account created!');
      router.replace('/login');
    } catch (error) {
      Alert.alert('Signup Failed', error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sign Up</Text>

      <TextInput
        placeholder="Email"
        style={styles.input}
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
        autoCorrect={false}
      />

      <View style={styles.row}>
        <TextInput
          placeholder="Password (min 6 chars)"
          style={[styles.input, { flex: 1 }]}
          value={password}
          onChangeText={setPassword}
          secureTextEntry={secure}
          autoCapitalize="none"
        />
        <TouchableOpacity onPress={() => setSecure(s => !s)} style={styles.toggle}>
          <Text>{secure ? 'Show' : 'Hide'}</Text>
        </TouchableOpacity>
      </View>

      <Button title={loading ? 'Registering…' : 'Register'} onPress={handleSignUp} disabled={loading} />

      <Text style={styles.link} onPress={() => router.replace('/login')}>
        Already have an account? Log in
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, flex: 1, justifyContent: 'center' },
  title: { fontSize: 24, marginBottom: 20, textAlign: 'center', fontWeight: '600' },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 10, marginBottom: 10, borderRadius: 5 },
  link: { marginTop: 15, color: 'blue', textAlign: 'center' },
  row: { flexDirection: 'row', alignItems: 'center' },
  toggle: { paddingHorizontal: 10, paddingVertical: 8, marginLeft: 8, borderWidth: 1, borderColor: '#ccc', borderRadius: 5 },
});
