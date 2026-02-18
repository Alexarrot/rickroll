import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, Button, Image } from 'react-native';

export default function App() {
  const [showVideo, setShowVideo] = useState(false);
  const [isAltColor, setIsAltColor] = useState(false);

  useEffect(() => {
    if (!showVideo) return;

    const interval = setInterval(() => {
      setIsAltColor((prev) => !prev);
    }, 500);

    return () => {
      clearInterval(interval);
      setIsAltColor(false); 
    };
  }, [showVideo]);

  return (
    <View style={styles.container}>
      {!showVideo ? (
        <View style={styles.center}>
          <Text style={styles.title}>(╯°□°）╯︵ ┻━┻</Text>
          <Button 
            title="Press Me" 
            onPress={() => setShowVideo(true)} 
            color="#36385c" 
          />
        </View>
      ) : (
        <View style={styles.center}>
          <Image
            source={{ uri: 'https://media1.tenor.com/m/x8v1oNUOmg4AAAAd/rickroll-roll.gif' }}
            style={styles.gifStyle}
          />
          
          <Text style={[
            styles.subtitle, 
            { color: isAltColor ? '#ff6b6b' : '#36385c' }
          ]}>
            *inserta música*
          </Text>

          <Button 
            title="Cerrar y Volver" 
            onPress={() => setShowVideo(false)} 
            color="#36385c" 
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ebe6da',
    padding: 20,
    justifyContent: 'center',
  },
  center: {
    alignItems: 'center',
    width: '100%',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#36385c',
    marginBottom: 20,
  },
  subtitle: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 20, 
    marginBottom: 15,
  },
  gifStyle: {
    width: '100%',
    height: 250,
    borderRadius: 15,
  },
});
