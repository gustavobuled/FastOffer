import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet, Alert, ScrollView, Platform,
} from 'react-native';
import { MaterialIcons, Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import CategoryIcon from '../components/CategoryIcon';

export default function DetailScreen({ route, navigation }) {
  const { offer, selected } = route.params;
  const [saved, setSaved]   = useState(false);

  const maxPrice  = Math.max(...offer.prices.map(p => p.price));
  const savings   = (maxPrice - selected.price).toFixed(2);
  const savingsPct = Math.round(((maxPrice - selected.price) / maxPrice) * 100);

  const saveFavorite = async () => {
    try {
      const existing = await AsyncStorage.getItem('favorites');
      const favs = existing ? JSON.parse(existing) : [];
      if (favs.find(f => f.id === offer.id)) {
        Alert.alert('Aviso', 'Esta oferta já está nos favoritos.');
        return;
      }
      favs.push({ ...offer, bestPrice: selected.price, bestApp: selected.app });
      await AsyncStorage.setItem('favorites', JSON.stringify(favs));
      setSaved(true);
      Alert.alert('Salvo!', 'Oferta adicionada aos favoritos.');
    } catch {
      Alert.alert('Erro', 'Não foi possível salvar.');
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>
      <View style={styles.hero}>
        <View style={styles.blob} />
        <CategoryIcon icon={offer.icon} boxSize={72} size={36} />
        <Text style={styles.heroName}>{offer.name}</Text>
        <Text style={styles.heroCat}>{offer.category}</Text>
      </View>
      <View style={styles.metricsRow}>
        <View style={styles.metricCard}>
          <MaterialIcons name="storefront" size={20} color="#E63946" />
          <Text style={styles.metricValue}>{selected.app}</Text>
          <Text style={styles.metricLabel}>Melhor app</Text>
        </View>
        <View style={[styles.metricCard, styles.metricHighlight]}>
          <MaterialIcons name="attach-money" size={20} color="#E63946" />
          <Text style={[styles.metricValue, { color: '#E63946' }]}>
            R$ {selected.price.toFixed(2)}
          </Text>
          <Text style={styles.metricLabel}>Menor preço</Text>
        </View>
        <View style={styles.metricCard}>
          <MaterialIcons name="trending-down" size={20} color="#2e7d32" />
          <Text style={[styles.metricValue, { color: '#2e7d32' }]}>-{savingsPct}%</Text>
          <Text style={styles.metricLabel}>Economia</Text>
        </View>
      </View>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Preços em todos os apps</Text>
        {offer.prices.map(p => {
          const isBest = p.app === selected.app;
          return (
            <View key={p.app} style={[styles.priceRow, isBest && styles.priceRowBest]}>
              <View style={[styles.appDot, { backgroundColor: p.color }]}>
                <MaterialIcons name="storefront" size={14} color="#fff" />
              </View>
              <Text style={[styles.priceAppName, isBest && { color: '#E63946', fontWeight: '700' }]}>
                {p.app}
              </Text>
              {isBest && (
                <View style={styles.bestPill}>
                  <MaterialIcons name="check-circle" size={11} color="#E63946" />
                  <Text style={styles.bestPillText}>Melhor</Text>
                </View>
              )}
              <Text style={[styles.priceVal, isBest && { color: '#E63946', fontWeight: '800' }]}>
                R$ {p.price.toFixed(2)}
              </Text>
            </View>
          );
        })}
      </View>
      <View style={styles.savingsBox}>
        <MaterialIcons name="savings" size={24} color="#2e7d32" />
        <View>
          <Text style={styles.savingsLabel}>Você economiza no {selected.app}</Text>
          <Text style={styles.savingsValue}>R$ {savings} em relação ao mais caro</Text>
        </View>
      </View>
      <View style={styles.actions}>
        <TouchableOpacity
          style={styles.btn}
          onPress={() => navigation.navigate('Redirect', { offer, best: selected })}
        >
          <MaterialIcons name="open-in-new" size={18} color="#fff" />
          <Text style={styles.btnText}>Abrir no {selected.app}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.btnOutline, saved && styles.btnSaved]}
          onPress={saveFavorite}
          disabled={saved}
        >
          <Ionicons
            name={saved ? 'heart' : 'heart-outline'}
            size={18}
            color={saved ? '#fff' : '#E63946'}
          />
          <Text style={[styles.btnOutlineText, saved && { color: '#fff' }]}>
            {saved ? 'Salvo nos favoritos' : 'Salvar nos favoritos'}
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f7' },
  hero: {
    backgroundColor: '#1a1a2e', alignItems: 'center',
    paddingTop: 28, paddingBottom: 28, overflow: 'hidden', gap: 10,
  },
  blob: {
    position: 'absolute', width: 200, height: 200, borderRadius: 100,
    top: -60, right: -40, backgroundColor: 'rgba(230,57,70,0.2)',
  },
  heroName: { fontSize: 20, fontWeight: '800', color: '#fff', letterSpacing: -0.3, textAlign: 'center' },
  heroCat:  { fontSize: 13, color: 'rgba(255,255,255,0.4)' },
  metricsRow: {
    flexDirection: 'row', gap: 10, padding: 14,
  },
  metricCard: {
    flex: 1, backgroundColor: '#fff', borderRadius: 12,
    padding: 12, alignItems: 'center', gap: 4,
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05, shadowRadius: 4, elevation: 1,
  },
  metricHighlight: { borderWidth: 1.5, borderColor: '#E63946' },
  metricValue: { fontSize: 14, fontWeight: '800', color: '#1a1a2e' },
  metricLabel: { fontSize: 10, color: '#aaa', fontWeight: '500' },
  section: { paddingHorizontal: 14, marginBottom: 12 },
  sectionTitle: {
    fontSize: 10, fontWeight: '700', letterSpacing: 0.7,
    color: '#aaa', textTransform: 'uppercase', marginBottom: 10,
  },
  priceRow: {
    backgroundColor: '#fff', borderRadius: 12, padding: 13,
    flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 7,
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04, shadowRadius: 4, elevation: 1,
  },
  priceRowBest: { borderWidth: 1.5, borderColor: '#E63946' },
  appDot: {
    width: 30, height: 30, borderRadius: 8,
    alignItems: 'center', justifyContent: 'center',
  },
  priceAppName: { flex: 1, fontSize: 14, fontWeight: '500', color: '#333' },
  bestPill: {
    flexDirection: 'row', alignItems: 'center', gap: 3,
    backgroundColor: '#FFF0F0', borderRadius: 20,
    paddingHorizontal: 8, paddingVertical: 3,
  },
  bestPillText: { fontSize: 10, fontWeight: '700', color: '#E63946' },
  priceVal: { fontSize: 15, fontWeight: '700', color: '#333' },
  savingsBox: {
    backgroundColor: '#E8F5E9', borderRadius: 13, marginHorizontal: 14,
    padding: 14, flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 16,
  },
  savingsLabel: { fontSize: 12, color: '#388e3c' },
  savingsValue:  { fontSize: 15, fontWeight: '800', color: '#2e7d32', marginTop: 2 },
  actions: { paddingHorizontal: 14, gap: 10 },
  btn: {
    backgroundColor: '#E63946', borderRadius: 13, padding: 16,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8,
  },
  btnText: { color: '#fff', fontWeight: '800', fontSize: 15 },
  btnOutline: {
    borderWidth: 1.5, borderColor: '#E63946', borderRadius: 13, padding: 15,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8,
  },
  btnSaved: { backgroundColor: '#E63946', borderColor: '#E63946' },
  btnOutlineText: { color: '#E63946', fontWeight: '700', fontSize: 14 },
});