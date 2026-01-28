import React, { useEffect, useState, useCallback } from 'react';
import { View, Text, FlatList, TouchableOpacity, Image, StyleSheet, ActivityIndicator, Alert } from 'react-native';
import axios from 'axios';
import * as SecureStore from 'expo-secure-store';
import { useFocusEffect } from '@react-navigation/native';

export default function DashboardScreen({ navigation }) {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);

  // 1. Initial Fetch on Mount
  useEffect(() => {
    fetchVideos();
  }, []);

  // 2. Refresh Fetch on Screen Focus
  useFocusEffect(
    useCallback(() => {
      fetchVideos();
    }, [])
  );

  const fetchVideos = async () => {
    try {
      const token = await SecureStore.getItemAsync('userToken');
      
      // Points to your verified active IP
      const response = await axios.get('http://192.168.1.13:5000/dashboard', {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      setVideos(response.data);
    } catch (error) {
      console.error("Dashboard Fetch Error:", error.message);
      // Helpful for debugging during your presentation
      Alert.alert("Connection Error", "Ensure backend is running at 192.168.1.13");
    } finally {
      setLoading(false);
    }
  };

  if (loading) return (
    <View style={styles.loadingContainer}>
      <ActivityIndicator size="large" color="#0000ff" />
      <Text style={{marginTop: 10}}>Loading your videos...</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Your Videos</Text>
      
      {videos.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text>No videos found. Check your MongoDB collection.</Text>
        </View>
      ) : (
        <FlatList
          data={videos}
          keyExtractor={(item) => item._id}
          renderItem={({ item }) => (
            <TouchableOpacity 
              style={styles.card}
              onPress={() => navigation.navigate('VideoPlayer', { videoId: item._id })}
            >
              <Image 
                source={{ uri: item.thumbnail_url || 'https://via.placeholder.com/150' }} 
                style={styles.thumbnail} 
              />
              <View style={styles.info}>
                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.desc}>{item.description}</Text>
              </View>
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5', padding: 10 },
  header: { fontSize: 22, fontWeight: 'bold', marginVertical: 10 },
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  card: { backgroundColor: '#fff', marginBottom: 15, borderRadius: 8, overflow: 'hidden', elevation: 3 },
  thumbnail: { width: '100%', height: 200 },
  info: { padding: 10 },
  title: { fontSize: 18, fontWeight: 'bold' },
  desc: { color: '#666', marginTop: 4 }
});