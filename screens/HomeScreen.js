import React, { useState } from 'react';
import {
  View, Text, FlatList, TouchableOpacity,
  StyleSheet, TextInput, StatusBar, Platform,
} from 'react-native';
import { MaterialIcons, Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { categories, offers } from '../data/offers';
import CategoryIcon from '../components/CategoryIcon';

export default function HomeScreen({ navigation }) {
  const [search, setSearch]     = useState('');
  const [selected, setSelected] = useState(null);

  const filtered = offers.filter(o =>
    (selected ? o.category === selected : true) &&
    o.name.toLowerCase().includes(search.toLowerCase())
  );

  const getBest     = prices => prices.reduce((a, b) => a.price < b.price ? a : b);
  const getSavingsPct = prices => {
    const max = Math.max(...prices.map(p => p.price));
    const min = Math.min(...prices.map(p => p.price));
    return Math.round(((max - min) / max) * 100);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <View style={styles.header}>
        <View style={styles.blob} />
        <View style={styles.headerTop}>
          <View>
            <Text style={styles.greeting}>Olá, bem-vindo 👋</Text>
            <Text style={styles.headerTitle}>
              Menor <Text style={styles.accent}>preço</Text>{'\n'}no delivery hoje.
            </Text>
          </View>
          <TouchableOpacity
            style={styles.notifBtn}
            onPress={() => navigation.navigate('Favoritos')}
          >
            <MaterialIcons name="favorite-border" size={20} color="rgba(255,255,255,0.8)" />
          </TouchableOpacity>
        </View>
        <View style={styles.searchBar}>
          <MaterialIcons name="search" size={18} color="rgba(255,255,255,0.4)" />
          <TextInput
            style={styles.searchInput}
            placeholder="Buscar prato ou categoria..."
            placeholderTextColor="rgba(255,255,255,0.3)"
            value={search}
            onChangeText={setSearch}
          />
          {search.length > 0 && (
            <TouchableOpacity onPress={() => setSearch('')}>
              <MaterialIcons name="close" size={16} color="rgba(255,255,255,0.4)" />
            </TouchableOpacity>
          )}
        </View>
      </View>
      <View style={styles.catsBar}>
        <FlatList
          data={[{ id: '__all__', label: 'Todos', icon: 'apps' }, ...categories.map(c => ({ id: c, label: c }))]}
          horizontal
          keyExtractor={i => i.id}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.catsList}
          renderItem={({ item }) => {
            const isActive = item.id === '__all__' ? selected === null : selected === item.id;
            const catIcons = {
              'Hambúrguer': 'lunch-dining',
              'Pizza':      'local-pizza',
              'Sushi':      'set-meal',
              'Frango':     'egg',
              'Açaí':       'icecream',
            };
            return (
              <TouchableOpacity
                style={[styles.chip, isActive && styles.chipActive]}
                onPress={() => item.id === '__all__'
                  ? setSelected(null)
                  : setSelected(selected === item.id ? null : item.id)
                }
              >
                <MaterialIcons
                  name={item.icon || catIcons[item.id] || 'restaurant'}
                  size={13}
                  color={isActive ? '#fff' : '#888'}
                />
                <Text style={[styles.chipText, isActive && styles.chipTextActive]}>
                  {item.label}
                </Text>
              </TouchableOpacity>
            );
          }}
        />
      </View>
      <FlatList
        data={filtered}
        keyExtractor={i => i.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <Text style={styles.sectionTitle}>
            {filtered.length} oferta{filtered.length !== 1 ? 's' : ''} encontrada{filtered.length !== 1 ? 's' : ''}
          </Text>
        }
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name="search-outline" size={48} color="#ddd" />
            <Text style={styles.emptyText}>Nenhum resultado para "{search}"</Text>
            <TouchableOpacity onPress={() => { setSearch(''); setSelected(null); }}>
              <Text style={styles.emptyLink}>Limpar filtros</Text>
            </TouchableOpacity>
          </View>
        }
        renderItem={({ item }) => {
          const best    = getBest(item.prices);
          const savings = getSavingsPct(item.prices);
          return (
            <TouchableOpacity
              style={styles.card}
              activeOpacity={0.82}
              onPress={() => navigation.navigate('Comparator', { offer: item })}
            >
              <CategoryIcon icon={item.icon} />
              <View style={styles.cardInfo}>
                <Text style={styles.cardName}>{item.name}</Text>
                <Text style={styles.cardCat}>{item.category}</Text>
                <View style={styles.appDots}>
                  {item.prices.map(p => (
                    <View key={p.app} style={[styles.appDot, { backgroundColor: p.color }]}>
                      <MaterialIcons name="storefront" size={10} color="#fff" />
                    </View>
                  ))}
                </View>
              </View>
              <View style={styles.cardRight}>
                <Text style={styles.cardFrom}>a partir de</Text>
                <Text style={styles.cardPrice}>R$ {best.price.toFixed(2)}</Text>
                {savings > 0 && (
                  <View style={styles.badge}>
                    <MaterialIcons name="trending-down" size={10} color="#2e7d32" />
                    <Text style={styles.badgeText}>-{savings}%</Text>
                  </View>
                )}
              </View>
              <MaterialIcons name="chevron-right" size={18} color="#ddd" style={{ marginLeft: 2 }} />
            </TouchableOpacity>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f7' },
  header: {
    backgroundColor: '#1a1a2e',
    paddingTop: Platform.OS === 'ios' ? 56 : 40,
    paddingHorizontal: 20, paddingBottom: 18, overflow: 'hidden',
  },
  blob: {
    position: 'absolute', width: 220, height: 220, borderRadius: 110,
    top: -60, right: -40, backgroundColor: 'rgba(230,57,70,0.22)',
  },
  headerTop: {
    flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'flex-start', marginBottom: 16,
  },
  greeting: { fontSize: 12, color: 'rgba(255,255,255,0.4)', marginBottom: 4 },
  headerTitle: { fontSize: 20, fontWeight: '800', color: '#fff', lineHeight: 26, letterSpacing: -0.3 },
  accent: { color: '#ff6b6b' },
  notifBtn: {
    width: 38, height: 38, backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 10, alignItems: 'center', justifyContent: 'center',
  },
  searchBar: {
    flexDirection: 'row', alignItems: 'center', gap: 8,
    backgroundColor: 'rgba(255,255,255,0.09)',
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.13)',
    borderRadius: 11, paddingHorizontal: 12, paddingVertical: 2,
  },
  searchInput: { flex: 1, color: '#fff', fontSize: 13, paddingVertical: 9 },
  catsBar: { backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#ebebeb' },
  catsList: { paddingHorizontal: 14, paddingVertical: 10, gap: 7 },
  chip: {
    flexDirection: 'row', alignItems: 'center', gap: 4,
    backgroundColor: '#f2f2f2', borderRadius: 20,
    paddingHorizontal: 12, paddingVertical: 6,
  },
  chipActive: { backgroundColor: '#E63946' },
  chipText: { fontSize: 12, fontWeight: '500', color: '#555' },
  chipTextActive: { color: '#fff' },
  list: { padding: 16, paddingBottom: 20 },
  sectionTitle: {
    fontSize: 10, fontWeight: '700', letterSpacing: 0.6,
    textTransform: 'uppercase', color: '#aaa', marginBottom: 12,
  },
  empty: { alignItems: 'center', paddingVertical: 48, gap: 10 },
  emptyText: { fontSize: 14, color: '#aaa', textAlign: 'center' },
  emptyLink: { fontSize: 13, color: '#E63946', fontWeight: '600' },
  card: {
    backgroundColor: '#fff', borderRadius: 16, padding: 13,
    marginBottom: 10, flexDirection: 'row', alignItems: 'center', gap: 12,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06, shadowRadius: 8, elevation: 2,
  },
  cardInfo: { flex: 1, gap: 2 },
  cardName: { fontSize: 14, fontWeight: '700', color: '#1a1a2e', letterSpacing: -0.2 },
  cardCat:  { fontSize: 11, color: '#aaa' },
  appDots: { flexDirection: 'row', gap: 4, marginTop: 5 },
  appDot: {
    width: 18, height: 18, borderRadius: 5,
    alignItems: 'center', justifyContent: 'center',
  },
  cardRight: { alignItems: 'flex-end', gap: 2 },
  cardFrom:  { fontSize: 9, color: '#bbb' },
  cardPrice: { fontSize: 15, fontWeight: '800', color: '#E63946', letterSpacing: -0.3 },
  badge: {
    flexDirection: 'row', alignItems: 'center', gap: 2,
    backgroundColor: '#E8F5E9', borderRadius: 5, paddingHorizontal: 5, paddingVertical: 2,
  },
  badgeText: { fontSize: 9, fontWeight: '700', color: '#2e7d32' },
});