import React, { useEffect, useState } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet, Linking, Platform,
} from 'react-native';
import { MaterialIcons, Ionicons } from '@expo/vector-icons';
import CategoryIcon from '../components/CategoryIcon';

export default function RedirectScreen({ route, navigation }) {
  const { offer, best } = route.params;
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1600);
    return () => clearTimeout(t);
  }, []);

  const openApp = () => {
    Linking.canOpenURL(best.deeplink).then(ok => {
      if (ok) Linking.openURL(best.deeplink);
      else Alert.alert('App não instalado', `Abra o ${best.app} manualmente.`);
    });
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <View style={styles.loadingIconBox}>
          <MaterialIcons name="search" size={32} color="#E63946" />
        </View>
        <Text style={styles.loadingTitle}>Buscando melhor oferta...</Text>
        <Text style={styles.loadingSubtitle}>Comparando preços em {offer.prices.length} apps</Text>
        <View style={styles.dotsRow}>
          {[0, 1, 2].map(i => (
            <View key={i} style={[styles.dot, i === 1 && styles.dotActive]} />
          ))}
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.blob} />

      <View style={styles.trophyBox}>
        <MaterialIcons name="emoji-events" size={40} color="#F9A825" />
      </View>
      <Text style={styles.title}>Melhor preço{'\n'}encontrado!</Text>

      <View style={styles.card}>
        <CategoryIcon icon={offer.icon} boxSize={64} size={32} />
        <Text style={styles.cardName}>{offer.name}</Text>

        <View style={styles.appRow}>
          <View style={[styles.appDot, { backgroundColor: best.color }]}>
            <MaterialIcons name="storefront" size={14} color="#fff" />
          </View>
          <Text style={styles.appName}>{best.app}</Text>
        </View>

        <Text style={styles.price}>R$ {best.price.toFixed(2)}</Text>

        <View style={styles.savingsPill}>
          <MaterialIcons name="trending-down" size={14} color="#2e7d32" />
          <Text style={styles.savingsText}>
            Economia de R$ {(Math.max(...offer.prices.map(p => p.price)) - best.price).toFixed(2)} vs maior preço
          </Text>
        </View>
      </View>

      <TouchableOpacity style={styles.btn} onPress={openApp}>
        <MaterialIcons name="open-in-new" size={18} color="#fff" />
        <Text style={styles.btnText}>Abrir {best.app} agora</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.secondaryBtn} onPress={() => navigation.navigate('HomeMain')}>
        <Ionicons name="arrow-back-outline" size={16} color="#666" />
        <Text style={styles.secondaryText}>Buscar outra oferta</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, backgroundColor: '#f5f5f7',
    alignItems: 'center', justifyContent: 'center',
    padding: 24, overflow: 'hidden',
  },
  blob: {
    position: 'absolute', width: 300, height: 300, borderRadius: 150,
    top: -80, right: -80, backgroundColor: 'rgba(230,57,70,0.1)',
  },
  loadingContainer: {
    flex: 1, backgroundColor: '#f5f5f7',
    alignItems: 'center', justifyContent: 'center', gap: 12,
  },
  loadingIconBox: {
    width: 72, height: 72, backgroundColor: '#fff',
    borderRadius: 20, alignItems: 'center', justifyContent: 'center',
    shadowColor: '#000', shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1, shadowRadius: 12, elevation: 4, marginBottom: 8,
  },
  loadingTitle:    { fontSize: 18, fontWeight: '800', color: '#1a1a2e' },
  loadingSubtitle: { fontSize: 13, color: '#aaa' },
  dotsRow:  { flexDirection: 'row', gap: 8, marginTop: 8 },
  dot:       { width: 8, height: 8, borderRadius: 4, backgroundColor: '#ddd' },
  dotActive: { backgroundColor: '#E63946', width: 20 },
  trophyBox: {
    width: 72, height: 72, backgroundColor: '#FFF8E1',
    borderRadius: 20, alignItems: 'center', justifyContent: 'center', marginBottom: 12,
  },
  title: {
    fontSize: 26, fontWeight: '800', color: '#1a1a2e',
    textAlign: 'center', lineHeight: 32, marginBottom: 24, letterSpacing: -0.5,
  },
  card: {
    backgroundColor: '#fff', borderRadius: 20, padding: 24,
    alignItems: 'center', width: '100%', gap: 10, marginBottom: 20,
    shadowColor: '#000', shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08, shadowRadius: 16, elevation: 4,
  },
  cardName: { fontSize: 17, fontWeight: '700', color: '#1a1a2e', textAlign: 'center' },
  appRow:   { flexDirection: 'row', alignItems: 'center', gap: 8 },
  appDot:   { width: 26, height: 26, borderRadius: 7, alignItems: 'center', justifyContent: 'center' },
  appName:  { fontSize: 14, color: '#555', fontWeight: '500' },
  price:    { fontSize: 36, fontWeight: '800', color: '#E63946', letterSpacing: -1 },
  savingsPill: {
    flexDirection: 'row', alignItems: 'center', gap: 5,
    backgroundColor: '#E8F5E9', borderRadius: 20, paddingHorizontal: 12, paddingVertical: 6,
  },
  savingsText: { fontSize: 12, color: '#2e7d32', fontWeight: '600' },
  btn: {
    backgroundColor: '#E63946', borderRadius: 14, padding: 16,
    width: '100%', flexDirection: 'row', alignItems: 'center',
    justifyContent: 'center', gap: 8, marginBottom: 10,
  },
  btnText:       { color: '#fff', fontWeight: '800', fontSize: 16 },
  secondaryBtn: {
    flexDirection: 'row', alignItems: 'center', gap: 6, padding: 10,
  },
  secondaryText: { color: '#888', fontSize: 14, fontWeight: '500' },
});