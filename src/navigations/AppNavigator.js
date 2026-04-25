import React from 'react';
import { Text, TouchableOpacity } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

// Screens import
import ExerciseDetailScreen from '../screens/ExerciseDetailScreen'; 
import OnboardingScreen from '../screens/OnboardingScreen'; 
import HomeScreen from '../screens/HomeScreen';

const Stack = createNativeStackNavigator();

const AppNavigator = () => {
  return (
    <Stack.Navigator
      initialRouteName="Onboarding"
      screenOptions={{
        headerStyle: { backgroundColor: '#121212', height: 110 },
        headerTitleAlign: 'center',
      }}
    >
      {/* 1. Onboarding Screen */}
      <Stack.Screen 
        name="Onboarding" 
        component={OnboardingScreen} 
        options={{ headerShown: false }} 
      />

      {/* 2. Home Screen */}
      <Stack.Screen 
        name="Home" 
        component={HomeScreen} 
        options={({ navigation }) => ({
          headerShown: true,
          headerStyle: { 
            backgroundColor: '#121212', 
            height: 110, 
            elevation: 0, 
            shadowOpacity: 0 
          },
          headerTitle: () => (
            <Text style={{ 
              color: '#CCFF00', 
              fontSize: 28, 
              fontWeight: '900', 
              fontStyle: 'italic' 
            }}>
              FITNESS
            </Text>
          ),
          headerRight: () => (
            <TouchableOpacity 
              onPress={() => alert('Profile')} 
              style={{ marginRight: 20 }}
            >
              <Ionicons name="person-circle-outline" size={32} color="#CCFF00" />
            </TouchableOpacity>
          ),
          headerLeft: () => (
      <TouchableOpacity 
        onPress={() => navigation.navigate('Onboarding')} 
        style={{ marginLeft: 15 }}
      >
        <Ionicons name="arrow-back" size={28} color="#FFFFFF" /> 
      </TouchableOpacity>
    ), // Home screen par back arrow nahi chahiye
        })} 
      />

      {/* 3. Details Screen (Description Page) */}
      <Stack.Screen 
        name="Details" 
        component={ExerciseDetailScreen} 
        options={{ headerShown: false }} 
      />
    </Stack.Navigator>
  );
};

export default AppNavigator;