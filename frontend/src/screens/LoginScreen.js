import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';
import axios from 'axios';
import * as SecureStore from 'expo-secure-store';
// This hook fixes the "undefined" error
import { useNavigation } from '@react-navigation/native'; 

export default function LoginScreen() {
  const navigation = useNavigation(); // Grab navigation safely
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async () => {
    try {
      console.log("Attempting login...");
      // Using your verified IP
      const response = await axios.post('http://192.168.1.13:5000/auth/login', {
        email: email.trim(),
        password: password,
      });

      if (response.data.access_token) {
        await SecureStore.setItemAsync('userToken', response.data.access_token);
        // Safe navigation to Dashboard
        navigation.navigate('Dashboard'); 
      }
    } catch (error) {
      console.log("Login Error:", error);
      Alert.alert('Login Failed', 'Check credentials or backend connection');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>API-First Video App</Text>
      <TextInput
        style={styles.input}
        placeholder="Email"
        autoCapitalize="none"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
      />
      <TextInput
        style={styles.input}
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />
      <Button title="LOGIN" onPress={handleLogin} />
      
      <View style={{ marginTop: 20 }}>
        <Button 
          title="Go to Signup" 
          color="#666" 
          onPress={() => navigation.navigate('Signup')} 
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20, backgroundColor: '#fff' },
  title: { fontSize: 24, marginBottom: 20, textAlign: 'center', fontWeight: 'bold' },
  input: { borderBottomWidth: 1, marginBottom: 15, padding: 8, fontSize: 16 },
});