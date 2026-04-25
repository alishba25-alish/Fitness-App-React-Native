import React, { useRef, useCallback } from 'react';
import { View, Text, StyleSheet, ImageBackground, TouchableOpacity, Animated, Dimensions } from 'react-native';
import { useFocusEffect } from '@react-navigation/native'; 

const { width } = Dimensions.get('window'); 
const OnboardingScreen = ({ navigation }) => {
 
  const slideAnim = useRef(new Animated.Value(0)).current;

  useFocusEffect(
    useCallback(() => {
      slideAnim.setValue(0);
    }, [slideAnim])
  );

  const handleStart = () => {
    slideAnim.stopAnimation(); 

    Animated.timing(slideAnim, {
      toValue: -width, 
      duration: 500, 
      useNativeDriver: true, 
    }).start(({ finished }) => {
      
      if (finished) {
        
        navigation.navigate('Home');
      }
    });
  };

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.animLayer, { transform: [{ translateX: slideAnim }] }]}>
        <ImageBackground 
          source={require('../../assets/Splash-image.png')} 
          style={styles.bg}
          resizeMode="cover"
        >
          <View style={styles.overlay} />
          <View style={styles.content}>
            <Text style={styles.slogan}>BE HEALTHY{"\n"}BE STRONGER{"\n"}BE YOURSELF</Text>
            <TouchableOpacity style={styles.btn} onPress={handleStart} activeOpacity={0.8}>
              <Text style={styles.btnText}>Get Started →</Text>
            </TouchableOpacity>
          </View>
        </ImageBackground>
      </Animated.View>
    </View>
  );
};

export default OnboardingScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212' }, 
  animLayer: { flex: 1 },
  bg: { width: '100%', height: '100%', justifyContent: 'flex-end' },
  overlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.5)' },
  content: { padding: 30, paddingBottom: 100 },
  slogan: { fontSize: 36, fontWeight: 'bold', color: '#fff', opacity: 0.7, marginBottom: 50 },
  btn: { backgroundColor: '#CCFF00', padding: 20, borderRadius: 30, alignItems: 'center' },
  btnText: { color: '#000', fontWeight: 'bold', fontSize: 18 },
});