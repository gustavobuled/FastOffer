import React, { useState, useCallback } from 'react';
import {
  View, Text, FlatList, TouchableOpacity,
  StyleSheet, Alert, Platform,
} from 'react-native';
import { MaterialIcons, Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';
import CategoryIcon from '../components/CategoryIcon';

export default function FavoritesScreen({ navigation }) {
  const [favorites, setFavorites] = useState([]);

  useFocusEffect(
    useCallback(() => {
      AsyncStorage.getItem('favorites').then(data => {
        setFavorites(data ? JSON.parse(data) : []);
      });
    }, [])
  );

  const remove = async (id) => {
    Alert.alert('Remover favorito', 'Deseja remover esta oferta dos favoritos?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Remover', style: 'destructive',
        onPress: async () => {
          const updated = favorites.filter(f => f.id !== id);
          setFavorites(updated);
          await AsyncStorage.setItem('favorites', JSON.stringify(updated));
        },
      },
    ]);
  };

  if (favorites.length === 0) {
    return (
      <View style={styles.empty}>
        <View style={styles.emptyIconBox}>
          <Ionicons name="heart-outline" size={36} color="#E63946" />
        </View>
        <Text style={styles.emptyTitle}>Nenhum favorito ainda</Text>
        <Text style={styles.emptySubtitle}>
          Compare ofertas e salve as melhores aqui para acessar rapidamente.
        </Text>
        <TouchableOpacity
          style={styles.emptyBtn}
          onPress={() => navigation.navigate('Início')}
        >
          <MaterialIcons name="search" size={16} color="#fff" />
          <Text style={styles.emptyBtnText}>Explorar ofertas</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.blob} />
        <Text style={styles.headerTitle}>Favoritos</Text>
        <Text style={styles.headerSubtitle}>{favorites.length} oferta{favorites.length !== 1 ? 's' : ''} salva{favorites.length !== 1 ? 's' : ''}</Text>
      </View>

      <FlatList
        data={favorites}
        keyExtractor={i => i.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            activeOpacity={0.82}
            onPress={() => navigation.navigate('Início', {
              screen: 'Comparator',
              params: { offer: item },
            })}
          >
            <CategoryIcon icon={item.icon} boxSize={50} size={24} />
            <View style={styles.cardInfo}>
              <Text style={styles.cardName}>{item.name}</Text>
              <View style={styles.appRow}>
                <View style={[styles.appDot, { backgroundColor: item.prices?.find(p => p.app === item.bestApp)?.color || '#E63946' }]}>
                  <MaterialIcons name="storefront" size={10} color="#fff" />
                </View>
                <Text style={styles.cardApp}>{item.bestApp}</Text>
              </View>
            </View>
            <View style={styles.cardRight}>
              <Text style={styles.cardPrice}>R$ {item.bestPrice.toFixed(2)}</Text>
              <TouchableOpacity style={styles.removeBtn} onPress={() => remove(item.id)}>
                <Ionicons name="trash-outline" size={16} color="#ccc" />
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f7' },
  header: {
    backgroundColor: '#1a1a2e',
    paddingTop: Platform.OS === 'ios' ? 56 : 40,
    paddingHorizontal: 20, paddingBottom: 20, overflow: 'hidden',
  },
  blob: {
    position: 'absolute', width: 180, height: 180, borderRadius: 90,
    top: -50, right: -30, backgroundColor: 'rgba(230,57,70,0.22)',
  },
  headerTitle:    { fontSize: 24, fontWeight: '800', color: '#fff', letterSpacing: -0.5 },
  headerSubtitle: { fontSize: 13, color: 'rgba(255,255,255,0.4)', marginTop: 4 },
  list: { padding: 14 },
  card: {
    backgroundColor: '#fff', borderRadius: 14, padding: 13,
    marginBottom: 9, flexDirection: 'row', alignItems: 'center', gap: 12,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05, shadowRadius: 6, elevation: 2,
  },
  cardInfo:  { flex: 1, gap: 5 },
  cardName:  { fontSize: 14, fontWeight: '700', color: '#1a1a2e' },
  appRow:    { flexDirection: 'row', alignItems: 'center', gap: 6 },
  appDot:    { width: 18, height: 18, borderRadius: 5, alignItems: 'center', justifyContent: 'center' },
  cardApp:   { fontSize: 12, color: '#888', fontWeight: '500' },
  cardRight: { alignItems: 'flex-end', gap: 8 },
  cardPrice: { fontSize: 15, fontWeight: '800', color: '#E63946' },
  removeBtn: { padding: 4 },
  empty: {
    flex: 1, backgroundColor: '#f5f5f7',
    alignItems: 'center', justifyContent: 'center', padding: 32, gap: 12,
  },
  emptyIconBox: {
    width: 80, height: 80, backgroundColor: '#FFF0F0',
    borderRadius: 24, alignItems: 'center', justifyContent: 'center', marginBottom: 8,
  },
  emptyTitle:    { fontSize: 20, fontWeight: '800', color: '#1a1a2e' },
  emptySubtitle: { fontSize: 14, color: '#aaa', textAlign: 'center', lineHeight: 20 },
  emptyBtn: {
    backgroundColor: '#E63946', borderRadius: 12, padding: 14, marginTop: 8,
    flexDirection: 'row', alignItems: 'center', gap: 8,
  },
  emptyBtnText: { color: '#fff', fontWeight: '700', fontSize: 14 },
});