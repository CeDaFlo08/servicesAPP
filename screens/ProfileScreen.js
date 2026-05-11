import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity,
  Switch, ScrollView, Alert, TextInput, Modal
} from 'react-native';
import { useApp } from '../context/AppContext';
import { supabase } from '../lib/supabase';

const TEMAS = ['🔵 Azul', '🟣 Morado', '🟢 Verde', '🔴 Rojo'];
const COLORES = {
  '🔵 Azul':   '#2563EB',
  '🟣 Morado': '#7c3aed',
  '🟢 Verde':  '#16a34a',
  '🔴 Rojo':   '#dc2626',
};

export default function ProfileScreen({ navigation }) {
  const { user, logout, darkMode, toggleDarkMode } = useApp();
  const [temaActivo, setTemaActivo]     = useState('🔵 Azul');
  const [notifs, setNotifs]             = useState(true);
  const [modalVisible, setModalVisible] = useState(false);
  const [nuevoNombre, setNuevoNombre]   = useState('');

  const colorPrimario = COLORES[temaActivo];
  const nombre = user?.email?.split('@')[0] || 'Usuario';
  const inicial = nombre[0].toUpperCase();

  const handleLogout = async () => {
    Alert.alert('Cerrar sesión', '¿Estás seguro?', [
      { text: 'Cancelar', style: 'cancel' },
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

  const handleCambiarNombre = () => {
    if (!nuevoNombre.trim()) {
      Alert.alert('Error', 'El nombre no puede estar vacío');
      return;
    }
    Alert.alert('✅ Guardado', `Nombre actualizado a "${nuevoNombre}"`);
    setModalVisible(false);
    setNuevoNombre('');
  };

  return (
    <ScrollView
      style={[styles.container, darkMode && styles.dark]}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={[styles.header, { backgroundColor: colorPrimario }]}>
        <View style={styles.avatarCircle}>
          <Text style={styles.avatarLetra}>{inicial}</Text>
        </View>
        <Text style={styles.nombreText}>{nombre}</Text>
        <Text style={styles.emailText}>{user?.email}</Text>
        <TouchableOpacity
          style={styles.editarBtn}
          onPress={() => setModalVisible(true)}
        >
          <Text style={styles.editarBtnText}>✏️ Editar nombre</Text>
        </TouchableOpacity>
      </View>

      {/* Stats */}
      <View style={[styles.statsRow, darkMode && styles.cardDark]}>
        <View style={styles.statItem}>
          <Text style={[styles.statNum, { color: colorPrimario }]}>5</Text>
          <Text style={[styles.statLabel, darkMode && styles.textMuted]}>Servicios</Text>
        </View>
        <View style={[styles.statDivider, darkMode && styles.dividerDark]} />
        <View style={styles.statItem}>
          <Text style={[styles.statNum, { color: colorPrimario }]}>3</Text>
          <Text style={[styles.statLabel, darkMode && styles.textMuted]}>Historial</Text>
        </View>
        <View style={[styles.statDivider, darkMode && styles.dividerDark]} />
        <View style={styles.statItem}>
          <Text style={[styles.statNum, { color: colorPrimario }]}>⭐ 4.8</Text>
          <Text style={[styles.statLabel, darkMode && styles.textMuted]}>Calificación</Text>
        </View>
      </View>

      {/* Apariencia */}
      <Text style={[styles.seccion, darkMode && styles.textLight]}>🎨 Apariencia</Text>
      <View style={[styles.card, darkMode && styles.cardDark]}>
        <View style={styles.opcionRow}>
          <Text style={[styles.opcionLabel, darkMode && styles.textLight]}>Modo oscuro</Text>
          <Switch
            value={darkMode}
            onValueChange={toggleDarkMode}
            trackColor={{ true: colorPrimario }}
          />
        </View>
        <View style={[styles.separador, darkMode && styles.separadorDark]} />
        <Text style={[styles.subLabel, darkMode && styles.textMuted]}>Color principal</Text>
        <View style={styles.temasRow}>
          {TEMAS.map(t => (
            <TouchableOpacity
              key={t}
              style={[
                styles.temaBtn,
                { backgroundColor: COLORES[t] },
                temaActivo === t && styles.temaBtnActivo
              ]}
              onPress={() => setTemaActivo(t)}
            >
              {temaActivo === t && <Text style={styles.temaCheck}>✓</Text>}
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Preferencias */}
      <Text style={[styles.seccion, darkMode && styles.textLight]}>⚙️ Preferencias</Text>
      <View style={[styles.card, darkMode && styles.cardDark]}>
        <View style={styles.opcionRow}>
          <View>
            <Text style={[styles.opcionLabel, darkMode && styles.textLight]}>Notificaciones</Text>
            <Text style={[styles.opcionSub, darkMode && styles.textMuted]}>Avisos de nuevos servicios</Text>
          </View>
          <Switch
            value={notifs}
            onValueChange={setNotifs}
            trackColor={{ true: colorPrimario }}
          />
        </View>
      </View>

      {/* Cuenta */}
      <Text style={[styles.seccion, darkMode && styles.textLight]}>👤 Cuenta</Text>
      <View style={[styles.card, darkMode && styles.cardDark]}>
        <TouchableOpacity
          style={styles.opcionRow}
          onPress={() => Alert.alert('Info', `Cuenta: ${user?.email}`)}
        >
          <Text style={[styles.opcionLabel, darkMode && styles.textLight]}>📧 Mi correo</Text>
          <Text style={[styles.opcionValor, darkMode && styles.textMuted]}>{user?.email}</Text>
        </TouchableOpacity>
        <View style={[styles.separador, darkMode && styles.separadorDark]} />
        <TouchableOpacity
          style={styles.opcionRow}
          onPress={() => Alert.alert('Cambiar contraseña', 'Próximamente disponible.')}
        >
          <Text style={[styles.opcionLabel, darkMode && styles.textLight]}>🔒 Cambiar contraseña</Text>
          <Text style={styles.chevron}>›</Text>
        </TouchableOpacity>
        <View style={[styles.separador, darkMode && styles.separadorDark]} />
        <TouchableOpacity
          style={styles.opcionRow}
          onPress={() => Alert.alert('Acerca de', 'ServiceApp v1.0\nDesarrollado por alumnos de 6to semestre CETIS.')}
        >
          <Text style={[styles.opcionLabel, darkMode && styles.textLight]}>ℹ️ Acerca de la app</Text>
          <Text style={styles.chevron}>›</Text>
        </TouchableOpacity>
      </View>

      {/* Logout */}
      <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
        <Text style={styles.logoutText}>🚪 Cerrar sesión</Text>
      </TouchableOpacity>

      <View style={{ height: 40 }} />

      {/* Modal editar nombre */}
      <Modal visible={modalVisible} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={[styles.modalCard, darkMode && styles.cardDark]}>
            <Text style={[styles.modalTitulo, darkMode && styles.textLight]}>Editar nombre</Text>
            <TextInput
              style={[styles.modalInput, darkMode && styles.modalInputDark]}
              placeholder="Nuevo nombre de usuario"
              placeholderTextColor={darkMode ? '#64748b' : '#94a3b8'}
              value={nuevoNombre}
              onChangeText={setNuevoNombre}
            />
            <TouchableOpacity
              style={[styles.modalBtn, { backgroundColor: colorPrimario }]}
              onPress={handleCambiarNombre}
            >
              <Text style={styles.modalBtnText}>Guardar</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setModalVisible(false)}>
              <Text style={[styles.modalCancelar, { color: colorPrimario }]}>Cancelar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container:      { flex: 1, backgroundColor: '#f1f5f9' },
  dark:           { backgroundColor: '#0f172a' },
  header:         { alignItems: 'center', paddingTop: 50, paddingBottom: 28, paddingHorizontal: 24 },
  avatarCircle:   { width: 88, height: 88, borderRadius: 44,
                    backgroundColor: 'rgba(255,255,255,0.25)',
                    justifyContent: 'center', alignItems: 'center', marginBottom: 12 },
  avatarLetra:    { fontSize: 40, color: '#fff', fontWeight: 'bold' },
  nombreText:     { color: '#fff', fontSize: 22, fontWeight: 'bold', textTransform: 'capitalize' },
  emailText:      { color: 'rgba(255,255,255,0.75)', fontSize: 13, marginTop: 4, marginBottom: 14 },
  editarBtn:      { backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 20,
                    paddingHorizontal: 16, paddingVertical: 7 },
  editarBtnText:  { color: '#fff', fontSize: 13, fontWeight: '600' },
  statsRow:       { flexDirection: 'row', backgroundColor: '#fff', marginHorizontal: 16,
                    marginTop: -1, borderRadius: 16, padding: 16,
                    justifyContent: 'space-around', elevation: 3, marginBottom: 8 },
  cardDark:       { backgroundColor: '#1e293b' },
  statItem:       { alignItems: 'center' },
  statNum:        { fontSize: 20, fontWeight: 'bold' },
  statLabel:      { fontSize: 12, color: '#64748b', marginTop: 2 },
  statDivider:    { width: 1, backgroundColor: '#e2e8f0' },
  dividerDark:    { backgroundColor: '#334155' },
  seccion:        { fontSize: 13, fontWeight: 'bold', color: '#64748b',
                    paddingHorizontal: 20, marginTop: 20, marginBottom: 8, textTransform: 'uppercase' },
  textLight:      { color: '#f1f5f9' },
  textMuted:      { color: '#94a3b8' },
  card:           { backgroundColor: '#fff', marginHorizontal: 16,
                    borderRadius: 16, overflow: 'hidden', elevation: 2 },
  opcionRow:      { flexDirection: 'row', justifyContent: 'space-between',
                    alignItems: 'center', padding: 16 },
  opcionLabel:    { fontSize: 15, color: '#1e293b', fontWeight: '500' },
  opcionSub:      { fontSize: 12, color: '#94a3b8', marginTop: 2 },
  opcionValor:    { fontSize: 13, color: '#64748b', maxWidth: 180 },
  chevron:        { fontSize: 22, color: '#94a3b8' },
  separador:      { height: 1, backgroundColor: '#f1f5f9', marginHorizontal: 16 },
  separadorDark:  { backgroundColor: '#334155' },
  subLabel:       { fontSize: 13, color: '#64748b', paddingHorizontal: 16, marginBottom: 10 },
  temasRow:       { flexDirection: 'row', gap: 12, paddingHorizontal: 16, paddingBottom: 16 },
  temaBtn:        { width: 36, height: 36, borderRadius: 18,
                    justifyContent: 'center', alignItems: 'center' },
  temaBtnActivo:  { borderWidth: 3, borderColor: '#fff', elevation: 4 },
  temaCheck:      { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  logoutBtn:      { margin: 16, marginTop: 20, backgroundColor: '#fee2e2',
                    borderRadius: 14, padding: 16, alignItems: 'center' },
  logoutText:     { color: '#dc2626', fontSize: 16, fontWeight: 'bold' },
  modalOverlay:   { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  modalCard:      { backgroundColor: '#fff', borderTopLeftRadius: 24,
                    borderTopRightRadius: 24, padding: 28 },
  modalTitulo:    { fontSize: 18, fontWeight: 'bold', color: '#1e293b', marginBottom: 16 },
  modalInput:     { backgroundColor: '#f1f5f9', borderRadius: 12, padding: 14,
                    fontSize: 16, marginBottom: 14, color: '#1e293b' },
  modalInputDark: { backgroundColor: '#0f172a', color: '#f1f5f9' },
  modalBtn:       { borderRadius: 12, padding: 16, alignItems: 'center', marginBottom: 12 },
  modalBtnText:   { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  modalCancelar:  { textAlign: 'center', fontSize: 15, fontWeight: '600' },
});