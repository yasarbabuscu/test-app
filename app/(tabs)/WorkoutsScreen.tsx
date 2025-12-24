import { MaterialCommunityIcons } from '@expo/vector-icons';
import React from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface Workout {
  id: string;
  title: string;
  duration: string;
  level: 'Başlangıç' | 'Orta' | 'Zor';
  calories: number;
  icon: any;
}

const WORKOUT_DATA: Workout[] = [
  { id: '1', title: 'Tüm Vücut', duration: '20 dk', level: 'Başlangıç', calories: 150, icon: 'human-greeting' },
  { id: '2', title: 'Karın Kası', duration: '15 dk', level: 'Orta', calories: 120, icon: 'abs-begin' },
  { id: '3', title: 'Kuvvet', duration: '45 dk', level: 'Zor', calories: 400, icon: 'weight-lifter' },
];

const WorkoutsScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Egzersizler</Text>
      <FlatList
        data={WORKOUT_DATA}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.card}>
            <MaterialCommunityIcons name={item.icon} size={30} color="#6200EE" />
            <View style={{ flex: 1, marginLeft: 15 }}>
              <Text style={{ fontSize: 18, fontWeight: 'bold' }}>{item.title}</Text>
              <Text style={{ color: '#666' }}>{item.duration} • {item.calories} kcal</Text>
            </View>
            <Text style={{ color: item.level === 'Zor' ? 'red' : 'green' }}>{item.level}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f9fa', padding: 20, paddingTop: 50 },
  header: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  card: { backgroundColor: '#fff', padding: 15, borderRadius: 12, flexDirection: 'row', alignItems: 'center', marginBottom: 10, elevation: 2 }
});

export default WorkoutsScreen;