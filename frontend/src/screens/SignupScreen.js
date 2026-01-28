import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';
import axios from 'axios';

export default function SignupScreen({ navigation }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSignup = async () => {
    // 1. SAFETY CHECK: Prevent empty submissions during presentation
    if (!name || !email || !password) {
      Alert.alert("Error", "Please fill in all fields");
      return;
    }

    try {
      // Points to your active IP
      const response = await axios.post('http://192.168.1.13:5000/auth/signup', {
        name,
        email: email.trim(),
        password,
      });

      if (response.status === 201) {
        Alert.alert("Success", "Account created! Please login.");
        navigation.navigate('Login');
      }
    } catch (error) {
      console.log("Signup Error:", error);
      Alert.alert("Error", error.response?.data?.msg || "Signup failed");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create Account</Text>
      <TextInput 
        style={styles.input} 
        placeholder="Full Name" 
        value={name} 
        onChangeText={setName} 
      />
      <TextInput 
        style={styles.input} 
        placeholder="Email" 
        autoCapitalize="none" 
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
      <View style={{ marginBottom: 10 }}>
        <Button title="REGISTER" onPress={handleSignup} />
      </View>
      <Button title="Back to Login" onPress={() => navigation.navigate('Login')} color="#666" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20, backgroundColor: '#fff' },
  title: { fontSize: 24, marginBottom: 20, textAlign: 'center', fontWeight: 'bold' },
  input: { borderBottomWidth: 1, marginBottom: 15, padding: 8, fontSize: 16 },
});