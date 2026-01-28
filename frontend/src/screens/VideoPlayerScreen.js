import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { WebView } from 'react-native-webview';

export default function VideoPlayerScreen({ route }) {
  const { videoId } = route.params;

  return (
    <View style={styles.container}>
      <WebView 
        source={{ uri: `http://192.168.1.13:5000/video/${videoId}/stream` }} 
        style={styles.video}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  video: { flex: 1 }
});