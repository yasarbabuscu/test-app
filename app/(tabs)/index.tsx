import { MaterialCommunityIcons } from '@expo/vector-icons'; // İkon seti
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

// TypeScript için veri tipi tanımlayalım
interface StatCardProps {
  title: string;
  value: string;
  icon: any;
  color: string;
}

// Küçük bir alt bileşen (Stat Kartı)
const StatCard = ({ title, value, icon, color }: StatCardProps) => (
  <View style={[styles.card, { borderLeftColor: color, borderLeftWidth: 5 }]}>
    <MaterialCommunityIcons name={icon} size={32} color={color} />
    <View style={styles.cardInfo}>
      <Text style={styles.cardTitle}>{title}</Text>
      <Text style={styles.cardValue}>{value}</Text>
    </View>
  </View>
);

const HomeScreen = () => {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.welcomeText}>Merhaba Şampiyon! 👋</Text>
        <Text style={styles.dateText}>Bugün harika bir gün.</Text>
      </View>

      {/* İstatistik Bölümü */}
      <View style={styles.statsContainer}>
        <StatCard title="Adım" value="8,450" icon="walk" color="#4CAF50" />
        <StatCard title="Kalori" value="450 kcal" icon="fire" color="#FF5722" />
        <StatCard title="Süre" value="45 dk" icon="clock-outline" color="#2196F3" />
      </View>

      {/* Antrenman Başlat Butonu */}
      <Text style={styles.sectionTitle}>Hızlı Aksiyon</Text>
      <TouchableOpacity style={styles.actionButton}>
        <MaterialCommunityIcons name="play-circle" size={24} color="white" />
        <Text style={styles.actionButtonText}>Antrenmanı Başlat</Text>
      </TouchableOpacity>

      {/* Günlük Hedefler */}
      <View style={styles.goalBox}>
        <Text style={styles.goalText}>Günlük Su Hedefi: 1.5L / 2.5L</Text>
        <View style={styles.progressBg}>
          <View style={[styles.progressFill, { width: '60%' }]} />
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA' },
  header: { padding: 25, paddingTop: 50, backgroundColor: '#FFF' },
  welcomeText: { fontSize: 24, fontWeight: 'bold', color: '#333' },
  dateText: { fontSize: 16, color: '#888', marginTop: 5 },
  statsContainer: { padding: 15 },
  card: {
    backgroundColor: '#FFF',
    flexDirection: 'row',
    padding: 20,
    borderRadius: 12,
    marginBottom: 15,
    alignItems: 'center',
    // Gölge ayarları
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
  },
  cardInfo: { marginLeft: 20 },
  cardTitle: { fontSize: 14, color: '#666' },
  cardValue: { fontSize: 20, fontWeight: 'bold', color: '#333' },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginLeft: 20, marginTop: 10 },
  actionButton: {
    backgroundColor: '#6200EE',
    margin: 20,
    padding: 18,
    borderRadius: 15,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionButtonText: { color: 'white', fontSize: 18, fontWeight: 'bold', marginLeft: 10 },
  goalBox: { padding: 20, backgroundColor: '#FFF', marginHorizontal: 20, borderRadius: 15 },
  goalText: { marginBottom: 10, fontWeight: '500' },
  progressBg: { height: 10, backgroundColor: '#EEE', borderRadius: 5 },
  progressFill: { height: 10, backgroundColor: '#4CAF50', borderRadius: 5 },
});

export default HomeScreen;