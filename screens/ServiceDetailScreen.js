import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { useApp } from '../context/AppContext';

export default function ServiceDetailScreen({ route, navigation }) {
  const { darkMode } = useApp();
  const { servicio } = route.params;

  const handleContratar = () => {
    Alert.alert(
      '¡Listo! 🎉',
      `Tu solicitud para "${servicio.nombre}" ha sido registrada. Nos pondremos en contacto contigo pronto.`,
      [{ text: 'OK', onPress: () => navigation.navigate('Services') }]
    );
  };

  return (
    <ScrollView
      style={[styles.container, darkMode && styles.dark]}
      contentContainerStyle={styles.content}
    >
      {/* Header */}
      <View style={[styles.header, darkMode && styles.headerDark]}>
        <Text style={styles.icono}>{servicio.icono}</Text>
        <Text style={[styles.nombre, darkMode && styles.textLight]}>{servicio.nombre}</Text>
        <View style={styles.precioBadge}>
          <Text style={styles.precioText}>{servicio.precio}</Text>
        </View>
      </View>

      {/* Descripción */}
      <View style={[styles.card, darkMode && styles.cardDark]}>
        <Text style={[styles.cardTitle, darkMode && styles.textLight]}>📋 ¿Qué incluye?</Text>
        <Text style={[styles.cardBody, darkMode && styles.textMuted]}>
          {servicio.descripcion || 'Sin descripción disponible.'}
        </Text>
      </View>

      {/* Tiempo estimado */}
      <View style={[styles.card, darkMode && styles.cardDark]}>
        <Text style={[styles.cardTitle, darkMode && styles.textLight]}>⏱ Tiempo estimado</Text>
        <Text style={[styles.cardBody, darkMode && styles.textMuted]}>
          {servicio.tiempo_estimado || 'A confirmar con el técnico'}
        </Text>
      </View>

      {/* Info */}
      <View style={[styles.card, darkMode && styles.cardDark]}>
        <Text style={[styles.cardTitle, darkMode && styles.textLight]}>ℹ️ Información</Text>
        {[
          ['💳 Pago', 'Efectivo o transferencia'],
          ['📍 Modalidad', 'Presencial / A domicilio'],
          ['🛡 Garantía', '30 días en el servicio'],
        ].map(([label, val]) => (
          <View key={label} style={styles.infoRow}>
            <Text style={styles.infoLabel}>{label}</Text>
            <Text style={[styles.infoVal, darkMode && styles.textMuted]}>{val}</Text>
          </View>
        ))}
      </View>

      {/* Botones */}
      <TouchableOpacity style={styles.btnContratar} onPress={handleContratar}>
        <Text style={styles.btnContratarText}>✅ Sí, quiero este servicio</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.btnOtro, darkMode && styles.btnOtroDark]}
        onPress={() => navigation.goBack()}
      >
        <Text style={[styles.btnOtroText, darkMode && styles.textLight]}>🔄 Escoger otro servicio</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container:        { flex: 1, backgroundColor: '#f1f5f9' },
  dark:             { backgroundColor: '#0f172a' },
  content:          { padding: 20, paddingBottom: 40 },
  header:           { backgroundColor: '#fff', borderRadius: 20, padding: 28,
                      alignItems: 'center', marginBottom: 16, elevation: 3 },
  headerDark:       { backgroundColor: '#1e293b' },
  icono:            { fontSize: 64, marginBottom: 12 },
  nombre:           { fontSize: 22, fontWeight: 'bold', color: '#1e293b',
                      textAlign: 'center', marginBottom: 12 },
  precioBadge:      { backgroundColor: '#2563EB', paddingHorizontal: 20,
                      paddingVertical: 8, borderRadius: 20 },
  precioText:       { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  card:             { backgroundColor: '#fff', borderRadius: 16, padding: 18,
                      marginBottom: 14, elevation: 2 },
  cardDark:         { backgroundColor: '#1e293b' },
  cardTitle:        { fontSize: 15, fontWeight: 'bold', color: '#1e293b', marginBottom: 10 },
  cardBody:         { fontSize: 15, color: '#475569', lineHeight: 22 },
  infoRow:          { flexDirection: 'row', justifyContent: 'space-between',
                      paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: '#f1f5f9' },
  infoLabel:        { fontSize: 14, color: '#64748b' },
  infoVal:          { fontSize: 14, color: '#1e293b', fontWeight: '500' },
  btnContratar:     { backgroundColor: '#16a34a', borderRadius: 14, padding: 18,
                      alignItems: 'center', marginBottom: 12, elevation: 2 },
  btnContratarText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  btnOtro:          { backgroundColor: '#fff', borderRadius: 14, padding: 18,
                      alignItems: 'center', elevation: 2,
                      borderWidth: 1, borderColor: '#e2e8f0' },
  btnOtroDark:      { backgroundColor: '#1e293b', borderColor: '#334155' },
  btnOtroText:      { color: '#1e293b', fontSize: 16, fontWeight: '600' },
  textLight:        { color: '#f1f5f9' },
  textMuted:        { color: '#94a3b8' },
});