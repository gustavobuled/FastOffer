import React from 'react';
import {
  View, Text, FlatList, TouchableOpacity, StyleSheet, Platform,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import CategoryIcon from '../components/CategoryIcon';

export default function ComparatorScreen({ route, navigation }) {
  const { offer } = route.params;
  const sorted = [...offer.prices].sort((a, b) => a.price - b.price);
  const best   = sorted[0];
  const worst  = sorted[sorted.length - 1];
  const savings = (worst.price - best.price).toFixed(2);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.blob} />
        <View style={styles.offerRow}>
          <CategoryIcon icon={offer.icon} boxSize={54} size={28} />
          <View style={{ flex: 1 }}>
            <Text style={styles.offerName}>{offer.name}</Text>
            <Text style={styles.offerCat}>{offer.category} · {offer.prices.length} apps</Text>
          </View>
        </View>
      </View>

      <View style={styles.body}>
        <Text style={styles.label}>COMPARATIVO DE PREÇOS</Text>

        <FlatList
          data={sorted}
          keyExtractor={i => i.app}
          scrollEnabled={false}
          renderItem={({ item, index }) => {
            const isBest = index === 0;
            return (
              <TouchableOpacity
                style={[styles.row, isBest && styles.rowBest]}
                activeOpacity={0.8}
                onPress={() => navigation.navigate('Detail', { offer, selected: item })}
              >
                {isBest && (
                  <View style={styles.bestTag}>
                    <MaterialIcons name="verified" size={10} color="#fff" />
                    <Text style={styles.bestTagText}>MELHOR PREÇO</Text>
                  </View>
                )}
                <View style={[styles.appLogo, { backgroundColor: item.color }]}>
                  <MaterialIcons name="storefront" size={16} color="#fff" />
                </View>
                <Text style={[styles.appName, isBest && styles.textBest]}>{item.app}</Text>
                {index > 0 && (
                  <Text style={styles.diffText}>
                    +R$ {(item.price - best.price).toFixed(2)}
                  </Text>
                )}
                <Text style={[styles.price, isBest && styles.textBest]}>
                  R$ {item.price.toFixed(2)}
                </Text>
                <MaterialIcons
                  name="chevron-right"
                  size={18}
                  color={isBest ? '#E63946' : '#ccc'}
                />
              </TouchableOpacity>
            );
          }}
        />

        <View style={styles.savingsBox}>
          <View style={styles.savingsIconBox}>
            <MaterialIcons name="savings" size={22} color="#2e7d32" />
          </View>
          <View>
            <Text style={styles.savingsLabel}>Sua economia escolhendo {best.app}</Text>
            <Text style={styles.savingsValue}>R$ {savings} a menos</Text>
          </View>
        </View>

        {/* Botão principal */}
        <TouchableOpacity
          style={styles.btn}
          activeOpacity={0.85}
          onPress={() => navigation.navigate('Redirect', { offer, best })}
        >
          <MaterialIcons name="open-in-new" size={18} color="#fff" />
          <Text style={styles.btnText}>Abrir no {best.app} · R$ {best.price.toFixed(2)}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.btnOutline}
          onPress={() => navigation.navigate('Detail', { offer, selected: best })}
        >
          <MaterialIcons name="info-outline" size={16} color="#E63946" />
          <Text style={styles.btnOutlineText}>Ver detalhes completos</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f7' },
  header: {
    backgroundColor: '#1a1a2e',
    paddingTop: Platform.OS === 'ios' ? 16 : 12,
    paddingHorizontal: 20, paddingBottom: 20, overflow: 'hidden',
  },
  blob: {
    position: 'absolute', width: 180, height: 180, borderRadius: 90,
    top: -50, right: -30, backgroundColor: 'rgba(230,57,70,0.22)',
  },
  offerRow: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  offerName: { fontSize: 17, fontWeight: '800', color: '#fff', letterSpacing: -0.3 },
  offerCat:  { fontSize: 12, color: 'rgba(255,255,255,0.4)', marginTop: 3 },
  body: { padding: 16, flex: 1 },
  label: {
    fontSize: 10, fontWeight: '700', letterSpacing: 0.8,
    color: '#aaa', marginBottom: 12,
  },
  row: {
    backgroundColor: '#fff', borderRadius: 14, padding: 14,
    flexDirection: 'row', alignItems: 'center', gap: 10,
    marginBottom: 8, position: 'relative',
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04, shadowRadius: 4, elevation: 1,
  },
  rowBest: { borderWidth: 1.5, borderColor: '#E63946' },
  bestTag: {
    position: 'absolute', top: -1, right: 12,
    backgroundColor: '#E63946', borderRadius: '0 0 6 6',
    flexDirection: 'row', alignItems: 'center', gap: 3,
    paddingHorizontal: 8, paddingVertical: 3,
    borderBottomLeftRadius: 6, borderBottomRightRadius: 6,
  },
  bestTagText: { color: '#fff', fontSize: 8, fontWeight: '800', letterSpacing: 0.5 },
  appLogo: {
    width: 32, height: 32, borderRadius: 8,
    alignItems: 'center', justifyContent: 'center',
  },
  appName:  { flex: 1, fontSize: 14, fontWeight: '500', color: '#333' },
  textBest: { color: '#E63946', fontWeight: '700' },
  diffText: { fontSize: 11, color: '#bbb', fontWeight: '500' },
  price:    { fontSize: 15, fontWeight: '700', color: '#333', marginRight: 2 },
  savingsBox: {
    backgroundColor: '#E8F5E9', borderRadius: 12,
    padding: 14, flexDirection: 'row', alignItems: 'center',
    gap: 12, marginTop: 4, marginBottom: 14,
  },
  savingsIconBox: {
    width: 40, height: 40, backgroundColor: '#C8E6C9',
    borderRadius: 10, alignItems: 'center', justifyContent: 'center',
  },
  savingsLabel: { fontSize: 12, color: '#388e3c', fontWeight: '500' },
  savingsValue:  { fontSize: 17, fontWeight: '800', color: '#2e7d32', marginTop: 2 },
  btn: {
    backgroundColor: '#E63946', borderRadius: 13, padding: 16,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8,
    marginBottom: 10,
  },
  btnText: { color: '#fff', fontWeight: '800', fontSize: 15 },
  btnOutline: {
    borderWidth: 1.5, borderColor: '#E63946', borderRadius: 13, padding: 14,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6,
  },
  btnOutlineText: { color: '#E63946', fontWeight: '700', fontSize: 14 },
});