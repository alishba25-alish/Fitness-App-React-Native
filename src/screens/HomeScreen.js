import { Ionicons } from '@expo/vector-icons'; 
import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity, ScrollView, TextInput, StatusBar, Modal, Alert, ActivityIndicator } from 'react-native';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';

const INITIAL_DATA = {
  'Workouts': [
    { id: '1', title: 'Home Chest Workout', time: '45 min', level: 'Hard', image: require('../../assets/Chest-Workout.jpg') },
    { id: '2', title: 'Home Leg Workout', time: '45 min', level: 'Middle', image: require('../../assets/Leg-Workout.jpg') },
    { id: '3', title: 'Body Strength Burnout', time: '55 min', level: 'Hard', image: require('../../assets/Body-Strength-Workout.jpg') },
    { id: '4', title: 'Shoulder Workout', time: '15 min', level: 'Easy', image: require('../../assets/Shoulder-Workout.jpg') },
    { id: '5', title: 'Full Body HIIT', time: '30 min', level: 'Hard', image: require('../../assets/Full-Body-Hiit.jpg') },
    { id: '6', title: 'Abdominal Core', time: '20 min', level: 'Middle', image: require('../../assets/Abdominal-Core.jpg') },
    { id: '7', title: 'Bicep Blaster', time: '25 min', level: 'Middle', image: require('../../assets/Bicep-Blaster.jpg') },
    { id: '8', title: 'Yoga & Stretch', time: '40 min', level: 'Easy', image: require('../../assets/Yoga-Stretch.jpg') },
    { id: '9', title: 'Back Excellence', time: '50 min', level: 'Hard', image: require('../../assets/Back-Excerise.jpg') },
    { id: '10', title: 'Morning Cardio', time: '15 min', level: 'Easy', image: require('../../assets/Morning-Cardio.jpg') },
  ],
  'Fitness': [
    { id: 'f1', title: 'Twisted Jump', time: '20 min', level: 'Easy', image: require('../../assets/Twisted-Jump.jpg') },
    { id: 'f2', title: 'Plank Challenge', time: '5 min', level: 'Hard', image: require('../../assets/Plank-Challenges.jpg') },
    { id: 'f3', title: 'Mountain Climbers', time: '15 min', level: 'Middle', image: require('../../assets/Mountain-Climber.jpg') },
    { id: 'f4', title: 'Burpees Blast', time: '12 min', level: 'Hard', image: require('../../assets/Burpee-Blast.jpg') },
    { id: 'f5', title: 'Glute Bridge', time: '15 min', level: 'Easy', image: require('../../assets/Glute-Bridge.jpg') },
    { id: 'f6', title: 'Russian Twists', time: '10 min', level: 'Middle', image: require('../../assets/Russian-Twist.jpg') },
    { id: 'f7', title: 'Superman Stretch', time: '8 min', level: 'Easy', image: require('../../assets/Back-Excerise.jpg') },
    { id: 'f8', title: 'Jump Squats', time: '15 min', level: 'Hard', image: require('../../assets/Leg-Workout.jpg') },
    { id: 'f9', title: 'Tricep Dips', time: '20 min', level: 'Middle', image: require('../../assets/Tricep-Dips.jpg') },
    { id: 'f10', title: 'Wall Sit Hold', time: '10 min', level: 'Middle', image: require('../../assets/Wall-Sit-Hold.jpg') },
  ],
   'Plans': [
    { id: 'p1', title: '30 Days Weight Loss', time: '30 Days', level: 'Hard', image: require('../../assets/Weight-Loss.jpg') },
    { id: 'p2', title: '3 Muscle Building Pro', time: '3 Months', level: 'Hard', image: require('../../assets/Muscle-Image.jpg') },
    { id: 'p3', title: '7 Days Yoga Journey', time: '7 Days', level: 'Easy', image: require('../../assets/Yoga-Planning.jpg') },
    { id: 'p4', title: 'Morning Energy', time: '15 min/Day', level: 'Easy', image: require('../../assets/Morning-Energy.jpg') },
    { id: 'p5', title: 'Weekend Warrior', time: 'Sat-Sun', level: 'Hard', image: require('../../assets/Weekend-Warrior.jpg') },
    { id: 'p6', title: 'Office Fitness Stretches', time: '10 min/Day', level: 'Easy', image: require('../../assets/Office-Stretches.jpg') },
    { id: 'p7', title: 'Fat Burner HIIT', time: '21 Days', level: 'Hard', image: require('../../assets/Fat-Burner.jpg') },
    { id: 'p8', title: 'Total Body Transform', time: '12 Weeks', level: 'Hard', image: require('../../assets/Full-Body.jpg') },
    { id: 'p9', title: 'Flat Belly Core', time: '15 Days', level: 'Middle', image: require('../../assets/Flat-Belly.jpg') },
    { id: 'p10', title: 'Summer Shred Plan', time: '30 Days', level: 'Middle', image: require('../../assets/Summer-Transform.jpg') },
  ],
   'Food': [
    { id: 'd1', title: 'High Protein Oats', time: '350 kcal', level: 'Breakfast', image: require('../../assets/High-Protein-Oats.jpg') },
    { id: 'd2', title: 'Grilled Chicken Salad', time: '420 kcal', level: 'Lunch', image: require('../../assets/Grilled-Chicken.jpg') },
    { id: 'd3', title: 'Peanut Butter Toast', time: '280 kcal', level: 'Snack', image: require('../../assets/Butter-Toast.jpg') },
    { id: 'd4', title: 'Avocado Green Smoothie', time: '310 kcal', level: 'Breakfast', image: require('../../assets/Avacado-Smoothie.jpg') },
    { id: 'd5', title: 'Baked Salmon & Veggies', time: '450 kcal', level: 'Dinner', image: require('../../assets/Salmon-Veggies.jpg') },
    { id: 'd6', title: 'Quinoa Power Bowl', time: '380 kcal', level: 'Lunch', image: require('../../assets/Quino-Bowl.jpg') },
    { id: 'd7', title: 'Greek Yogurt & Berries', time: '220 kcal', level: 'Snack', image: require('../../assets/Berry-Yogurt.jpg') },
    { id: 'd8', title: 'Boiled Eggs & Spinach', time: '250 kcal', level: 'Breakfast', image: require('../../assets/Boiled-Eggs.jpg') },
    { id: 'd9', title: 'Protein Fruit Shake', time: '290 kcal', level: 'Post-Workout', image: require('../../assets/Fruits-Shake.jpg') },
    { id: 'd10', title: 'Mixed Nuts & Seeds', time: '180 kcal', level: 'Snack', image: require('../../assets/Nuts-Seeds.jpg') },
  ],
};

const BACKUP_QUOTES = [
  "Sore today, strong tomorrow.",
  "Don't stop when you're tired. Stop when you're done.",
  "Action is the foundational key to all success.",
  "Your body can stand almost anything. It's your mind that you have to convince.",
  "Fitness is not about being better than someone else. It's about being better than you were yesterday."
];

const HomeScreen = ({ navigation }) => {
  const [activeTab, setActiveTab] = useState('Workouts');
  const [data, setData] = useState(INITIAL_DATA);
  const [modalVisible, setModalVisible] = useState(false);
  const [quoteModal, setQuoteModal] = useState(false);
  const [quote, setQuote] = useState(BACKUP_QUOTES[0]);
  const [loadingQuote, setLoadingQuote] = useState(false);

  const [name, setName] = useState('');
  const [duration, setDuration] = useState('');
  const [category, setCategory] = useState('Workouts');
  const [difficulty, setDifficulty] = useState('Easy');
  const [description, setDescription] = useState('');

  const fetchQuote = async () => {
    setLoadingQuote(true);
    try {
      const response = await fetch(`https://api.quotable.io/random?tags=fitness|gym&r=${Math.random()}`);
      const result = await response.json();
      if (result.content) setQuote(result.content);
      else throw new Error();
    } catch (error) {
      const randomQuote = BACKUP_QUOTES[Math.floor(Math.random() * BACKUP_QUOTES.length)];
      setQuote(randomQuote);
    } finally {
      setLoadingQuote(false);
    }
  };

  const handleAddExercise = () => {
    if (!name || !duration) {
      Alert.alert("Error", "Please enter Name and Duration");
      return;
    }
    const randomSeed = Math.floor(Math.random() * 1000);
    const dynamicImage = { uri: `https://loremflickr.com/400/400/fitness,gym,workout?random=${randomSeed}` };

    const newEntry = {
      id: Date.now().toString(),
      title: name,
      time: category === 'Food' ? `${duration} kcal` : `${duration} min`,
      level: difficulty,
      image: dynamicImage,
      about: description
    };

    const updatedData = { ...data };
    updatedData[category] = [newEntry, ...updatedData[category]];
    setData(updatedData);
    setModalVisible(false);
    setName(''); setDuration(''); setDifficulty('Easy'); setCategory('Workouts'); setDescription('');
  };

  const handleDelete = (id) => {
    Alert.alert(
      "Delete Exercise",
      "Do you really want to delete this exercise?",
      [
        { text: "Cancel", style: "cancel" },
        { 
          text: "Delete", 
          style: "destructive",
          onPress: () => {
            const updatedData = { ...data };
            updatedData[activeTab] = updatedData[activeTab].filter(item => item.id !== id);
            setData(updatedData);
          }
        }
      ]
    );
  };

  const renderWorkoutCard = ({ item }) => {
    let iconName = 'play';
    if (activeTab === 'Food') iconName = 'flame';
    else if (activeTab === 'Fitness') iconName = 'barbell';
    else if (activeTab === 'Plans') iconName = 'calendar';

    return (
      <TouchableOpacity 
        style={styles.card} 
        onPress={() => navigation.navigate('Details', { item })}
        onLongPress={() => handleDelete(item.id)}
      >
        <Image source={typeof item.image === 'number' ? item.image : item.image} style={styles.cardImage} />
        <View style={styles.cardOverlay}>
          <Text style={styles.cardTitle}>{item.title}</Text>
          <View style={styles.cardFooter}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Ionicons name={iconName} size={12} color="#CCFF00" />
              <Text style={styles.cardInfo}>{item.time}</Text>
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Ionicons name="flash" size={12} color="#FFD700" />
              <Text style={styles.cardInfo}>{item.level}</Text>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      <View style={styles.tabSection}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {['Workouts', 'Fitness', 'Plans', 'Food'].map((tab) => (
            <TouchableOpacity key={tab} onPress={() => setActiveTab(tab)} style={[styles.tab, activeTab === tab && styles.activeTab]}>
              <Text style={[styles.tabText, activeTab === tab && styles.activeTabText]}>{tab}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <View style={styles.searchRow}>
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={18} color="#888" />
          <TextInput placeholder="Search exercises..." placeholderTextColor="#666" style={styles.searchInput} />
        </View>
        <TouchableOpacity style={styles.motivationBtn} onPress={() => { setQuoteModal(true); fetchQuote(); }}>
          <Ionicons name="chatbubbles-outline" size={24} color="#000" />
        </TouchableOpacity>
      </View>

      <FlatList
        data={data[activeTab] || []} 
        renderItem={renderWorkoutCard}
        keyExtractor={item => item.id}
        numColumns={2}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />

      {/* Motivation Modal */}
      <Modal visible={quoteModal} transparent animationType="fade">
        <View style={styles.quoteBackdrop}>
          <View style={styles.quoteBox}>
            <Ionicons name="ribbon" size={40} color="#CCFF00" />
            <View style={{ marginVertical: 20 }}>
              {loadingQuote ? <ActivityIndicator color="#CCFF00" /> : <Text style={styles.quoteText}>"{quote}"</Text>}
            </View>
            <View style={styles.modalBtnRow}>
              <TouchableOpacity style={styles.newQuoteBtn} onPress={fetchQuote}>
                <Text style={{fontWeight: 'bold'}}>New Quote</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.closeQuoteBtn} onPress={() => setQuoteModal(false)}>
                <Text style={{color: '#fff'}}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Add Exercise Modal */}
      <Modal visible={modalVisible} animationType="slide">
        <SafeAreaView style={styles.fullScreenModal}>
          <View style={styles.modalHeader}>
            <TouchableOpacity onPress={() => setModalVisible(false)}>
              <Ionicons name="close" size={30} color="#fff" />
            </TouchableOpacity>
            <Text style={styles.fullModalTitle}>Add Exercise</Text>
            <View style={{ width: 30 }} />
          </View>
          <ScrollView contentContainerStyle={{ padding: 25 }}>
            <Text style={styles.label}>Exercise Name</Text>
            <TextInput placeholder="e.g. Diamond Pushups" placeholderTextColor="#666" style={styles.fullInput} onChangeText={setName} />
            
            <Text style={styles.label}>{category === 'Food' ? "Calories" : "Duration (min)"}</Text>
            <TextInput placeholder="e.g. 30" placeholderTextColor="#666" keyboardType="numeric" style={styles.fullInput} onChangeText={setDuration} />
            
            <Text style={styles.label}>Category</Text>
            <View style={styles.fullOptionRow}>
              {['Workouts', 'Fitness', 'Plans', 'Food'].map(cat => (
                <TouchableOpacity key={cat} style={[styles.fullOptionBtn, category === cat && styles.activeOption]} onPress={() => setCategory(cat)}>
                  <Text style={{color: category === cat ? '#000' : '#fff'}}>{cat}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={styles.label}>Difficulty Level</Text>
            <View style={styles.fullOptionRow}>
              {['Easy', 'Middle', 'Hard'].map(lvl => (
                <TouchableOpacity key={lvl} style={[styles.fullOptionBtn, difficulty === lvl && styles.activeOption]} onPress={() => setDifficulty(lvl)}>
                  <Text style={{color: difficulty === lvl ? '#000' : '#fff'}}>{lvl}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={styles.label}>Description</Text>
            <TextInput placeholder="Write how to do this..." placeholderTextColor="#666" multiline style={[styles.fullInput, { height: 100, textAlignVertical: 'top' }]} onChangeText={setDescription} />

            <TouchableOpacity style={styles.fullAddBtn} onPress={handleAddExercise}>
              <Text style={styles.addBtnText}>Save Exercise</Text>
            </TouchableOpacity>
          </ScrollView>
        </SafeAreaView>
      </Modal>

      <TouchableOpacity style={styles.fab} onPress={() => setModalVisible(true)}>
        <Ionicons name="add" size={32} color="#000" />
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212' },
  tabSection: { paddingHorizontal: 20, marginTop: 10 },
  tab: { paddingHorizontal: 15, paddingVertical: 8, borderRadius: 20, backgroundColor: '#252525', marginRight: 10 },
  activeTab: { backgroundColor: '#CCFF00' },
  tabText: { color: '#888', fontWeight: 'bold' },
  activeTabText: { color: '#000' },
  searchRow: { flexDirection: 'row', paddingHorizontal: 20, marginVertical: 15 },
  searchContainer: { flex: 1, flexDirection: 'row', alignItems: 'center', backgroundColor: '#252525', borderRadius: 15, paddingHorizontal: 15, height: 50, marginRight: 10 },
  searchInput: { flex: 1, color: '#fff', marginLeft: 10 },
  motivationBtn: { backgroundColor: '#CCFF00', width: 50, height: 50, borderRadius: 15, justifyContent: 'center', alignItems: 'center' },
  listContainer: { paddingHorizontal: 10, paddingBottom: 100 },
  card: { flex: 1, height: 180, margin: 8, borderRadius: 20, overflow: 'hidden', backgroundColor: '#1e1e1e' },
  cardImage: { width: '100%', height: '100%', position: 'absolute' },
  cardOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'flex-end', padding: 12 },
  cardTitle: { color: '#fff', fontSize: 13, fontWeight: 'bold' },
  cardFooter: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 5 },
  cardInfo: { color: '#ddd', fontSize: 10, marginLeft: 4 },
  fab: { position: 'absolute', bottom: 30, right: 20, backgroundColor: '#CCFF00', width: 60, height: 60, borderRadius: 30, justifyContent: 'center', alignItems: 'center', elevation: 5 },
  
  fullScreenModal: { flex: 1, backgroundColor: '#121212' },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', padding: 20, alignItems: 'center', borderBottomWidth: 0.5, borderBottomColor: '#333' },
  fullModalTitle: { color: '#CCFF00', fontSize: 20, fontWeight: 'bold' },
  fullInput: { backgroundColor: '#1e1e1e', color: '#fff', borderRadius: 12, padding: 15, marginBottom: 20, borderWidth: 1, borderColor: '#333' },
  label: { color: '#888', fontSize: 12, marginBottom: 8, fontWeight: 'bold', textTransform: 'uppercase' },
  fullOptionRow: { flexDirection: 'row', marginBottom: 20, flexWrap: 'wrap' },
  fullOptionBtn: { paddingHorizontal: 15, paddingVertical: 10, borderRadius: 10, backgroundColor: '#1e1e1e', marginRight: 10, marginBottom: 10, borderWidth: 1, borderColor: '#333' },
  activeOption: { backgroundColor: '#CCFF00', borderColor: '#CCFF00' },
  fullAddBtn: { backgroundColor: '#CCFF00', padding: 18, borderRadius: 15, alignItems: 'center', marginTop: 10 },
  addBtnText: { fontWeight: 'bold', fontSize: 16, color: '#000' },

  quoteBackdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.85)', justifyContent: 'center', alignItems: 'center' },
  quoteBox: { width: '85%', backgroundColor: '#1e1e1e', padding: 25, borderRadius: 25, alignItems: 'center', borderWidth: 1, borderColor: '#333' },
  quoteText: { color: '#fff', fontSize: 18, textAlign: 'center', fontStyle: 'italic', lineHeight: 26 },
  modalBtnRow: { flexDirection: 'row', justifyContent: 'space-between', width: '100%', marginTop: 10 },
  newQuoteBtn: { backgroundColor: '#CCFF00', padding: 12, borderRadius: 12, flex: 1, alignItems: 'center', marginRight: 10 },
  closeQuoteBtn: { backgroundColor: '#333', padding: 12, borderRadius: 12, flex: 1, alignItems: 'center' }
});

export default HomeScreen;