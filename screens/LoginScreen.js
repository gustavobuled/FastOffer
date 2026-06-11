import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, KeyboardAvoidingView, Platform, StatusBar,
} from 'react-native';
import { MaterialIcons, Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function LoginScreen({ navigation }) {
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState('');

  const handleLogin = async () => {
    if (!email || !password) { setError('Preencha e-mail e senha.'); return; }
    setLoading(true); setError('');
    setTimeout(async () => {
      await AsyncStorage.setItem('user', JSON.stringify({ name: 'João', email }));
      setLoading(false);
      navigation.replace('MainTabs');
    }, 1200);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <StatusBar barStyle="light-content" />
      <View style={styles.blob1} />
      <View style={styles.blob2} />

      <View style={styles.inner}>
        <View style={styles.logoRow}>
          <View style={styles.logoBox}>
            <MaterialIcons name="local-offer" size={22} color="#fff" />
          </View>
          <Text style={styles.brand}>FastOffer</Text>
        </View>
        <Text style={styles.tagline}>O menor preço, na palma da mão.</Text>

        <Text style={styles.headline}>Bem-vindo{'\n'}de volta.</Text>
        <Text style={styles.sub}>Acesse sua conta para ver as melhores ofertas de delivery.</Text>
        <Text style={styles.fieldLabel}>E-MAIL</Text>
        <View style={styles.inputWrapper}>
          <MaterialIcons name="mail-outline" size={18} color="rgba(255,255,255,0.35)" style={styles.inputIcon} />
          <TextInput
            style={styles.input}
            placeholder="seu@email.com"
            placeholderTextColor="rgba(255,255,255,0.3)"
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
          />
        </View>
        <Text style={styles.fieldLabel}>SENHA</Text>
        <View style={styles.inputWrapper}>
          <MaterialIcons name="lock-outline" size={18} color="rgba(255,255,255,0.35)" style={styles.inputIcon} />
          <TextInput
            style={styles.input}
            placeholder="••••••••"
            placeholderTextColor="rgba(255,255,255,0.3)"
            secureTextEntry={!showPass}
            value={password}
            onChangeText={setPassword}
          />
          <TouchableOpacity onPress={() => setShowPass(!showPass)} style={styles.eyeBtn}>
            <Ionicons
              name={showPass ? 'eye-outline' : 'eye-off-outline'}
              size={18}
              color="rgba(255,255,255,0.35)"
            />
          </TouchableOpacity>
        </View>

        {error ? (
          <View style={styles.errorBox}>
            <MaterialIcons name="error-outline" size={14} color="#ff6b6b" />
            <Text style={styles.errorText}>{error}</Text>
          </View>
        ) : null}

        <TouchableOpacity style={styles.btn} onPress={handleLogin} disabled={loading}>
          {loading
            ? <Text style={styles.btnText}>Entrando...</Text>
            : <View style={styles.btnInner}>
                <Text style={styles.btnText}>Entrar</Text>
                <MaterialIcons name="arrow-forward" size={18} color="#fff" />
              </View>
          }
        </TouchableOpacity>

        <TouchableOpacity style={styles.forgotBtn}>
          <Text style={styles.forgotText}>
            Esqueceu a senha? <Text style={styles.link}>Recuperar</Text>
          </Text>
        </TouchableOpacity>

        <View style={styles.divider}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>ou continue com</Text>
          <View style={styles.dividerLine} />
        </View>

        <View style={styles.socialRow}>
          <TouchableOpacity style={styles.socialBtn}>
            <MaterialIcons name="g-translate" size={18} color="rgba(255,255,255,0.7)" />
            <Text style={styles.socialText}>Google</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.socialBtn}>
            <Ionicons name="logo-apple" size={18} color="rgba(255,255,255,0.7)" />
            <Text style={styles.socialText}>Apple</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.registerText}>
          Não tem conta? <Text style={styles.link}>Criar grátis</Text>
        </Text>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#1a1a2e' },
  blob1: {
    position: 'absolute', width: 280, height: 280, borderRadius: 140,
    top: -80, right: -60, backgroundColor: 'rgba(230,57,70,0.22)',
  },
  blob2: {
    position: 'absolute', width: 200, height: 200, borderRadius: 100,
    bottom: 80, left: -60, backgroundColor: 'rgba(255,107,107,0.1)',
  },
  inner: { flex: 1, paddingHorizontal: 28, paddingTop: 64, paddingBottom: 32 },
  logoRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 6 },
  logoBox: {
    width: 40, height: 40, backgroundColor: '#E63946',
    borderRadius: 12, alignItems: 'center', justifyContent: 'center',
  },
  brand: { fontSize: 24, fontWeight: '800', color: '#fff', letterSpacing: -0.5 },
  tagline: { fontSize: 13, color: 'rgba(255,255,255,0.4)', fontStyle: 'italic', marginBottom: 32 },
  headline: { fontSize: 32, fontWeight: '800', color: '#fff', lineHeight: 38, marginBottom: 8, letterSpacing: -0.5 },
  sub: { fontSize: 14, color: 'rgba(255,255,255,0.4)', marginBottom: 28, lineHeight: 20 },
  fieldLabel: {
    fontSize: 11, fontWeight: '600', color: 'rgba(255,255,255,0.4)',
    letterSpacing: 1, marginBottom: 7,
  },
  inputWrapper: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.07)',
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.12)',
    borderRadius: 12, marginBottom: 16, paddingHorizontal: 12,
  },
  inputIcon: { marginRight: 8 },
  input: { flex: 1, color: '#fff', fontSize: 14, paddingVertical: 13 },
  eyeBtn: { padding: 4 },
  errorBox: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    marginBottom: 12,
  },
  errorText: { color: '#ff6b6b', fontSize: 12 },
  btn: { backgroundColor: '#E63946', borderRadius: 12, padding: 16, alignItems: 'center', marginTop: 4 },
  btnInner: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  btnText: { color: '#fff', fontWeight: '800', fontSize: 16, letterSpacing: 0.3 },
  forgotBtn: { marginTop: 14, alignItems: 'center' },
  forgotText: { fontSize: 13, color: 'rgba(255,255,255,0.35)' },
  link: { color: '#ff6b6b', fontWeight: '600' },
  divider: { flexDirection: 'row', alignItems: 'center', gap: 10, marginVertical: 20 },
  dividerLine: { flex: 1, height: 1, backgroundColor: 'rgba(255,255,255,0.1)' },
  dividerText: { fontSize: 11, color: 'rgba(255,255,255,0.25)' },
  socialRow: { flexDirection: 'row', gap: 10, marginBottom: 20 },
  socialBtn: {
    flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8,
    backgroundColor: 'rgba(255,255,255,0.07)',
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.12)',
    borderRadius: 10, padding: 12,
  },
  socialText: { color: 'rgba(255,255,255,0.7)', fontSize: 13, fontWeight: '500' },
  registerText: { textAlign: 'center', fontSize: 13, color: 'rgba(255,255,255,0.35)' },
});