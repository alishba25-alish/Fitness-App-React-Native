import React from 'react';
import { 
  View, Text, ImageBackground, ScrollView, TouchableOpacity, StyleSheet, Dimensions 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const { height } = Dimensions.get('window');

const ExerciseDetailScreen = ({ route, navigation }) => {
  const { item } = route.params;
  const isFood = item.level === 'Breakfast' || item.level === 'Lunch' || item.level === 'Snack' || item.level === 'Dinner' || item.level === 'Post-Workout';

  const calculateCalories = () => {
    if (isFood) return item.time; 
    const minutes = parseInt(item.time) || 20;
    const factor = item.level === 'Hard' ? 12 : item.level === 'Middle' ? 8 : 5;
    return `${minutes * factor} Cal`;
  };

  const caloriesDisplay = calculateCalories();

  return (
    <ScrollView style={styles.container} bounces={false}>
      <ImageBackground source={typeof item.image === 'number' ? item.image : item.image} style={styles.headerImage}>
        <View style={styles.overlay}>
          <TouchableOpacity 
            onPress={() => navigation.goBack()} 
            style={styles.backButton}
          >
            <Ionicons name="chevron-back" size={24} color="#FFFFFF" />
          </TouchableOpacity>

          <View style={styles.headerTextContainer}>
            <Text style={styles.titleText}>{item.title}</Text>
            <Text style={styles.subTitleText}>({isFood ? 'Healthy Nutrition' : `${item.level} Intensity`})</Text>
            
            <View style={styles.badgeContainer}>
              {!isFood && (
                <View style={styles.badge}>
                  <Ionicons name="play" size={14} color="white" />
                  <Text style={styles.badgeText}> {item.time}</Text>
                </View>
              )}
              
              <View style={styles.badge}>
                <Ionicons name="flame" size={14} color="#FF4500" />
                <Text style={styles.badgeText}> {caloriesDisplay}</Text>
              </View>
            </View>
          </View>
        </View>
      </ImageBackground>

      <View style={styles.contentContainer}>
        <Text style={styles.sectionTitle}>About</Text>
        <Text style={styles.descriptionText}>
          {item.about || `This ${item.title} is specifically curated to maintain your health. Focusing on ${item.level} consistency will help you achieve your goals faster.`}
        </Text>

        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>{isFood ? 'Category' : 'Level'}</Text>
            <Text style={styles.statValue}>{item.level}</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>{isFood ? 'Energy' : 'Duration'}</Text>
            <Text style={styles.statValue}>{item.time}</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>Focus</Text>
            <Text style={styles.statValue}>{item.focus || 'Full Body'}</Text>
          </View>
        </View>

        <TouchableOpacity style={styles.menuItem}>
          <Text style={styles.menuText}>Sound & Music</Text>
          <Ionicons name="chevron-forward" size={20} color="white" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.menuItem}>
          <Text style={styles.menuText}>Guide</Text>
          <Ionicons name="chevron-forward" size={20} color="white" />
        </TouchableOpacity>

        <Text style={styles.sectionTitle}>Trainer</Text>
        <View style={styles.trainerCard}>
          <View style={styles.trainerInfo}>
            <Text style={styles.trainerName}>Chris Heria</Text>
            <Text style={styles.trainerTitle}>High Intensity Fitness Trainer</Text>
            <Text style={styles.trainerExp}>7 years experience</Text>
          </View>
          <Ionicons name="chevron-forward" size={24} color="#CCFF00" />
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  backButton: {
    position: 'absolute', 
    top: 50,              
    left: 20,             
    zIndex: 10,           
    backgroundColor: 'rgba(0,0,0,0.3)', 
    borderRadius: 20,
    padding: 8,
  },
  container: { flex: 1, backgroundColor: '#121212' },
  headerImage: { width: '100%', height: height * 0.45 },
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.3)', padding: 20, justifyContent: 'space-between' },
  backButton: { backgroundColor: 'rgba(255,255,255,0.2)', padding: 8, borderRadius: 10, width: 40, marginTop: 30 },
  headerTextContainer: { marginBottom: 20 },
  titleText: { color: 'white', fontSize: 28, fontWeight: 'bold' },
  subTitleText: { color: 'white', fontSize: 18, opacity: 0.8 },
  badgeContainer: { flexDirection: 'row', marginTop: 15 },
  badge: { backgroundColor: 'rgba(255,255,255,0.2)', flexDirection: 'row', padding: 8, borderRadius: 20, marginRight: 10, alignItems: 'center' },
  badgeText: { color: 'white', fontSize: 12 },
  contentContainer: { padding: 20, backgroundColor: '#121212', borderTopLeftRadius: 30, borderTopRightRadius: 30, marginTop: -30 },
  sectionTitle: { color: 'white', fontSize: 20, fontWeight: 'bold', marginTop: 20 },
  descriptionText: { color: '#aaa', fontSize: 14, lineHeight: 22, marginTop: 10 },
  statsRow: { flexDirection: 'row', justifyContent: 'space-around', marginVertical: 25, borderTopWidth: 0.5, borderBottomWidth: 0.5, borderColor: '#333', paddingVertical: 15 },
  statItem: { alignItems: 'center' },
  statLabel: { color: '#666', fontSize: 12, marginBottom: 5 },
  statValue: { color: '#CCFF00', fontWeight: 'bold' },
  statDivider: { width: 1, height: '100%', backgroundColor: '#333' },
  menuItem: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 15, borderBottomWidth: 0.5, borderColor: '#333' },
  menuText: { color: 'white', fontSize: 16 },
  trainerCard: { backgroundColor: '#1C1C1E', borderRadius: 20, padding: 20, marginTop: 15, flexDirection: 'row', alignItems: 'center', marginBottom: 30 },
  trainerInfo: { flex: 1 },
  trainerName: { color: 'white', fontSize: 18, fontWeight: 'bold' },
  trainerTitle: { color: '#aaa', fontSize: 12, marginTop: 2 },
  trainerExp: { color: '#CCFF00', fontSize: 12, marginTop: 5, fontWeight: 'bold' },
});

export default ExerciseDetailScreen;