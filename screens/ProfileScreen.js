import React, { useState, useCallback } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet,
  ScrollView, Platform, Alert,
} from 'react-native';
import { MaterialIcons, Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';

export default function ProfileScreen({ navigation }) {
  const [user, setUser]           = useState({ name: 'Usuário', email: '' });
  const [favCount, setFavCount]   = useState(0);
  const [totalSaved, setTotalSaved] = useState(0);

  useFocusEffect(
    useCallback(() => {
      AsyncStorage.getItem('user').then(d => { if (d) setUser(JSON.parse(d)); });
      AsyncStorage.getItem('favorites').then(d => {
        if (d) {
          const favs = JSON.parse(d);
          setFavCount(favs.length);
          const saved = favs.reduce((acc, f) => {
            const maxP = Math.max(...(f.prices || []).map(p => p.price));
            return acc + (maxP - f.bestPrice);
          }, 0);
          setTotalSaved(saved);
        }
      });
    }, [])
  );

  const handleLogout = () => {
    Alert.alert('Sair', 'Deseja sair da sua conta?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Sair', style: 'destructive',
        onPress: async () => {
          await AsyncStorage.removeItem('user');
          navigation.replace('Login');
        },
      },
    ]);
  };

  const initials = user.name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);

  const menuItems = [
    { icon: 'favorite-border', label: 'Meus favoritos',    sub: `${favCount} ofertas salvas`,         onPress: () => navigation.navigate('Favoritos') },
    { icon: 'notifications-none', label: 'Notificações',   sub: 'Alertas de preço ativados' },
    { icon: 'security',        label: 'Privacidade',        sub: 'Gerencie seus dados' },
    { icon: 'help-outline',    label: 'Ajuda & Suporte',    sub: 'FAQ e contato' },
    { icon: 'star-border',     label: 'Avaliar o app',      sub: 'Deixe sua opinião na loja' },
    { icon: 'info-outline',    label: 'Sobre o FastOffer',  sub: 'Versão 1.0.0' },
  ];

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>
      <View style={styles.hero}>
        <View style={styles.blob} />
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{initials}</Text>
        </View>
        <Text style={styles.userName}>{user.name}</Text>
        <Text style={styles.userEmail}>{user.email}</Text>
      </View>
      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <MaterialIcons name="favorite" size={22} color="#E63946" />
          <Text style={styles.statValue}>{favCount}</Text>
          <Text style={styles.statLabel}>Favoritos</Text>
        </View>
        <View style={[styles.statCard, styles.statHighlight]}>
          <MaterialIcons name="savings" size={22} color="#2e7d32" />
          <Text style={[styles.statValue, { color: '#2e7d32' }]}>
            R$ {totalSaved.toFixed(2)}
          </Text>
          <Text style={styles.statLabel}>Total economizado</Text>
        </View>
        <View style={styles.statCard}>
          <MaterialIcons name="compare-arrows" size={22} color="#1565C0" />
          <Text style={styles.statValue}>3</Text>
          <Text style={styles.statLabel}>Apps monitorados</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Apps monitorados</Text>
        <View style={styles.appsRow}>
          {[
            { name: 'iFood',     color: '#EA1D2C' },
            { name: 'Rappi',     color: '#FF441B' },
            { name: 'Uber Eats', color: '#000' },
          ].map(app => (
            <View key={app.name} style={styles.appChip}>
              <View style={[styles.appDot, { backgroundColor: app.color }]}>
                <MaterialIcons name="storefront" size={14} color="#fff" />
              </View>
              <Text style={styles.appChipText}>{app.name}</Text>
              <MaterialIcons name="check-circle" size={14} color="#2e7d32" />
            </View>
          ))}
        </View>
      </View>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Configurações</Text>
        <View style={styles.menuCard}>
          {menuItems.map((item, idx) => (
            <TouchableOpacity
              key={item.label}
              style={[styles.menuItem, idx < menuItems.length - 1 && styles.menuItemBorder]}
              onPress={item.onPress}
              activeOpacity={0.7}
            >
              <View style={styles.menuIconBox}>
                <MaterialIcons name={item.icon} size={20} color="#666" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.menuLabel}>{item.label}</Text>
                <Text style={styles.menuSub}>{item.sub}</Text>
              </View>
              <MaterialIcons name="chevron-right" size={18} color="#ddd" />
            </TouchableOpacity>
          ))}
        </View>
      </View>
      <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
        <Ionicons name="log-out-outline" size={18} color="#E63946" />
        <Text style={styles.logoutText}>Sair da conta</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f7' },
  hero: {
    backgroundColor: '#1a1a2e', alignItems: 'center',
    paddingTop: Platform.OS === 'ios' ? 56 : 40,
    paddingBottom: 28, overflow: 'hidden', gap: 6,
  },
  blob: {
    position: 'absolute', width: 200, height: 200, borderRadius: 100,
    top: -50, right: -40, backgroundColor: 'rgba(230,57,70,0.2)',
  },
  avatar: {
    width: 72, height: 72, borderRadius: 24,
    backgroundColor: '#E63946', alignItems: 'center', justifyContent: 'center',
    marginBottom: 6,
  },
  avatarText:  { fontSize: 26, fontWeight: '800', color: '#fff' },
  userName:    { fontSize: 20, fontWeight: '800', color: '#fff', letterSpacing: -0.3 },
  userEmail:   { fontSize: 13, color: 'rgba(255,255,255,0.4)' },
  statsRow:    { flexDirection: 'row', gap: 10, padding: 14 },
  statCard: {
    flex: 1, backgroundColor: '#fff', borderRadius: 12,
    padding: 12, alignItems: 'center', gap: 4,
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05, shadowRadius: 4, elevation: 1,
  },
  statHighlight: { borderWidth: 1.5, borderColor: '#2e7d32' },
  statValue: { fontSize: 15, fontWeight: '800', color: '#1a1a2e' },
  statLabel: { fontSize: 9, color: '#aaa', fontWeight: '600', textAlign: 'center' },
  section:      { paddingHorizontal: 14, marginBottom: 14 },
  sectionTitle: {
    fontSize: 10, fontWeight: '700', letterSpacing: 0.7,
    color: '#aaa', textTransform: 'uppercase', marginBottom: 10,
  },
  appsRow:  { gap: 8 },
  appChip: {
    backgroundColor: '#fff', borderRadius: 10, padding: 12,
    flexDirection: 'row', alignItems: 'center', gap: 10,
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04, shadowRadius: 4, elevation: 1,
  },
  appDot:      { width: 28, height: 28, borderRadius: 7, alignItems: 'center', justifyContent: 'center' },
  appChipText: { flex: 1, fontSize: 14, fontWeight: '600', color: '#333' },
  menuCard: {
    backgroundColor: '#fff', borderRadius: 14, overflow: 'hidden',
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05, shadowRadius: 8, elevation: 2,
  },
  menuItem: {
    flexDirection: 'row', alignItems: 'center',
    padding: 14, gap: 12,
  },
  menuItemBorder: { borderBottomWidth: 1, borderBottomColor: '#f5f5f5' },
  menuIconBox: {
    width: 36, height: 36, backgroundColor: '#f5f5f7',
    borderRadius: 9, alignItems: 'center', justifyContent: 'center',
  },
  menuLabel: { fontSize: 14, fontWeight: '600', color: '#1a1a2e' },
  menuSub:   { fontSize: 11, color: '#aaa', marginTop: 1 },
  logoutBtn: {
    marginHorizontal: 14, borderWidth: 1.5, borderColor: '#E63946',
    borderRadius: 13, padding: 15, flexDirection: 'row',
    alignItems: 'center', justifyContent: 'center', gap: 8,
  },
  logoutText: { color: '#E63946', fontWeight: '700', fontSize: 14 },
});