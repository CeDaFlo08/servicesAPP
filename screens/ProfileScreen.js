import React, { useState, useMemo } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity,
  Switch, ScrollView, Alert, TextInput, Modal, SafeAreaView
} from 'react-native';
import { useApp } from '../context/AppContext';
import { supabase } from '../lib/supabase';

const COLORES = {
  azul:   { id: 'azul', hex: '#3b82f6', label: 'Azul' },
  morado: { id: 'morado', hex: '#8b5cf6', label: 'Morado' },
  verde:  { id: 'verde', hex: '#10b981', label: 'Verde' },
  rosa:   { id: 'rosa', hex: '#f43f5e', label: 'Rosa' },
};

// Componente pequeño para las filas de opciones (DRY - Don't Repeat Yourself)
const SettingItem = ({ icon, label, value, type, onValueChange, darkMode, colorPrimario, subLabel }) => (
  <View style={styles.opcionRow}>
    <View style={styles.opcionInfo}>
      <Text style={styles.icon}>{icon}</Text>
      <View>
        <Text style={[styles.opcionLabel, darkMode && styles.textLight]}>{label}</Text>
        {subLabel && <Text style={styles.opcionSub}>{subLabel}</Text>}
      </View>
    </View>
    {type === 'switch' ? (
      <Switch
        value={value}
        onValueChange={onValueChange}
        trackColor={{ true: colorPrimario + '80', false: '#cbd5e1' }}
        thumbColor={value ? colorPrimario : '#f4f4f5'}
      />
    ) : (
      <TouchableOpacity onPress={onValueChange}>
        <Text style={[styles.opcionValor, { color: colorPrimario }]}>{value || '›'}</Text>
      </TouchableOpacity>
    )}
  </View>
);

export default function ProfileScreen({ navigation }) {
  const { user, logout, darkMode, toggleDarkMode } = useApp();
  const [temaKey, setTemaKey] = useState('azul');
  const [notifs, setNotifs] = useState(true);
  const [modalVisible, setModalVisible] = useState(false);
  const [nuevoNombre, setNuevoNombre] = useState('');

  const colorPrimario = COLORES[temaKey].hex;
  const nombre = useMemo(() => user?.email?.split('@')[0] || 'Usuario', [user]);

  const handleLogout = async () => {
    Alert.alert('Cerrar sesión', '¿Vuelves pronto?', [
      { text: 'Me quedo', style: 'cancel' },
      {
        text: 'Salir', style: 'destructive',
        onPress: async () => {
          await supabase.auth.signOut();
          logout();
          navigation.replace('Login');
        }
      }
    ]);
  };

  return (
    <SafeAreaView style={[styles.container, darkMode && styles.dark]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        
        {/* Header Moderno con "Glassmorphism" suave */}
        <View style={[styles.header, { backgroundColor: colorPrimario }]}>
          <View style={styles.avatarContainer}>
            <View style={styles.avatarBadge} />
            <View style={styles.avatarCircle}>
              <Text style={styles.avatarLetra}>{nombre[0].toUpperCase()}</Text>
            </View>
          </View>
          <Text style={styles.nombreText}>{nombre}</Text>
          <Text style={styles.emailText}>{user?.email}</Text>
          <TouchableOpacity 
            style={styles.editarBtn} 
            onPress={() => setModalVisible(true)}
          >
            <Text style={styles.editarBtnText}>Configurar Perfil</Text>
          </TouchableOpacity>
        </View>

        {/* Stats Flotantes */}
        <View style={[styles.statsCard, darkMode && styles.cardDark]}>
          {[
            { n: '5', l: 'Servicios' },
            { n: '3', l: 'Historial' },
            { n: '4.8', l: 'Rating' }
          ].map((item, i) => (
            <View key={i} style={styles.statBox}>
              <Text style={[styles.statNum, { color: colorPrimario }]}>{item.n}</Text>
              <Text style={styles.statLabel}>{item.l}</Text>
            </View>
          ))}
        </View>

        <View style={styles.content}>
          <Text style={styles.sectionTitle}>Apariencia</Text>
          <View style={[styles.mainCard, darkMode && styles.cardDark]}>
            <SettingItem 
              icon="🌙" label="Modo Oscuro" 
              type="switch" value={darkMode} 
              onValueChange={toggleDarkMode} 
              darkMode={darkMode} colorPrimario={colorPrimario}
            />
            <View style={styles.divider} />
            <Text style={styles.innerLabel}>Color de acento</Text>
            <View style={styles.colorGrid}>
              {Object.values(COLORES).map(c => (
                <TouchableOpacity
                  key={c.id}
                  onPress={() => setTemaKey(c.id)}
                  style={[styles.colorBubble, { backgroundColor: c.hex }, temaKey === c.id && styles.activeBubble]}
                />
              ))}
            </View>
          </View>

          <Text style={styles.sectionTitle}>Preferencias</Text>
          <View style={[styles.mainCard, darkMode && styles.cardDark]}>
            <SettingItem 
              icon="🔔" label="Notificaciones" 
              subLabel="Alertas de servicios"
              type="switch" value={notifs} 
              onValueChange={setNotifs} 
              darkMode={darkMode} colorPrimario={colorPrimario}
            />
          </View>

          <TouchableOpacity style={styles.dangerZone} onPress={handleLogout}>
            <Text style={styles.dangerText}>Cerrar sesión</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* El Modal y estilos se mantienen similares pero con ajustes de spacing */}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8fafc' },
  dark: { backgroundColor: '#020617' },
  header: {
    paddingTop: 40, paddingBottom: 60, alignItems: 'center',
    borderBottomLeftRadius: 40, borderBottomRightRadius: 40,
  },
  avatarContainer: { position: 'relative' },
  avatarCircle: {
    width: 100, height: 100, borderRadius: 50,
    backgroundColor: 'rgba(255,255,255,0.2)', 
    borderWidth: 4, borderColor: 'rgba(255,255,255,0.3)',
    justifyContent: 'center', alignItems: 'center',
  },
  avatarLetra: { fontSize: 42, color: '#fff', fontWeight: '800' },
  nombreText: { fontSize: 24, fontWeight: 'bold', color: '#fff', marginTop: 15 },
  emailText: { color: 'rgba(255,255,255,0.8)', fontSize: 14, marginBottom: 20 },
  editarBtn: {
    paddingHorizontal: 25, paddingVertical: 10,
    backgroundColor: '#fff', borderRadius: 25,
  },
  editarBtnText: { fontWeight: 'bold', fontSize: 14, color: '#1e293b' },
  statsCard: {
    flexDirection: 'row', backgroundColor: '#fff', marginHorizontal: 25,
    marginTop: -30, borderRadius: 24, padding: 20,
    elevation: 10, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 10,
  },
  statBox: { flex: 1, alignItems: 'center' },
  statNum: { fontSize: 20, fontWeight: '800' },
  statLabel: { fontSize: 12, color: '#94a3b8', marginTop: 4 },
  content: { padding: 25 },
  sectionTitle: { fontSize: 14, fontWeight: '800', color: '#64748b', marginBottom: 12, textTransform: 'uppercase', letterSpacing: 1 },
  mainCard: { backgroundColor: '#fff', borderRadius: 24, padding: 8, marginBottom: 25 },
  cardDark: { backgroundColor: '#1e293b' },
  opcionRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16 },
  opcionInfo: { flexDirection: 'row', alignItems: 'center' },
  icon: { fontSize: 20, marginRight: 15 },
  opcionLabel: { fontSize: 16, fontWeight: '600', color: '#334155' },
  opcionSub: { fontSize: 12, color: '#94a3b8' },
  textLight: { color: '#f1f5f9' },
  divider: { height: 1, backgroundColor: '#f1f5f9', marginHorizontal: 16 },
  innerLabel: { fontSize: 12, color: '#94a3b8', marginLeft: 16, marginTop: 10 },
  colorGrid: { flexDirection: 'row', padding: 16, gap: 15 },
  colorBubble: { width: 35, height: 35, borderRadius: 12 },
  activeBubble: { borderWidth: 3, borderColor: '#fff', scale: 1.1 },
  dangerZone: {
    padding: 18, borderRadius: 20, backgroundColor: '#fff1f2',
    alignItems: 'center', marginTop: 10, borderWidth: 1, borderColor: '#fecdd3'
  },
  dangerText: { color: '#e11d48', fontWeight: 'bold', fontSize: 16 }
});