import React from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity,
  ScrollView, StatusBar
} from 'react-native';
import { useApp } from '../context/AppContext';

const CATEGORIAS = [
  { icono: '💻', label: 'Cómputo' },
  { icono: '📱', label: 'Móviles' },
  { icono: '🔧', label: 'Soporte' },
  { icono: '🌐', label: 'Redes' },
];

const DESTACADOS = [
  { icono: '⭐', titulo: 'Mejor valorado', desc: 'Reparación de PC', precio: '$300' },
  { icono: '🔥', titulo: 'Más solicitado', desc: 'Soporte a domicilio', precio: '$500' },
];

export default function HomeScreen({ navigation }) {
  const { user, darkMode } = useApp();
  const hora = new Date().getHours();
  const saludo = hora < 12 ? 'Buenos días' : hora < 18 ? 'Buenas tardes' : 'Buenas noches';
  const nombre = user?.email?.split('@')[0] || 'Usuario';

  return (
    <ScrollView
      style={[styles.container, darkMode && styles.dark]}
      showsVerticalScrollIndicator={false}
    >
      <StatusBar barStyle={darkMode ? 'light-content' : 'dark-content'} />

      {/* Header */}
      <View style={[styles.header, darkMode && styles.headerDark]}>
        <View>
          <Text style={styles.saludo}>{saludo} 👋</Text>
          <Text style={styles.nombre}>{nombre}</Text>
        </View>
        <View style={styles.avatarCircle}>
          <Text style={styles.avatarLetra}>{nombre[0].toUpperCase()}</Text>
        </View>
      </View>

      {/* Banner */}
      <View style={styles.banner}>
        <View style={styles.bannerTexto}>
          <Text style={styles.bannerTitulo}>¿Necesitas ayuda técnica?</Text>
          <Text style={styles.bannerSub}>Encuentra el servicio que necesitas</Text>
          <TouchableOpacity
            style={styles.bannerBtn}
            onPress={() => navigation.navigate('Services')}
          >
            <Text style={styles.bannerBtnText}>Ver servicios →</Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.bannerEmoji}>🛠️</Text>
      </View>

      {/* Categorías */}
      <Text style={[styles.seccionTitulo, darkMode && styles.textLight]}>Categorías</Text>
      <View style={styles.categoriasRow}>
        {CATEGORIAS.map((cat, i) => (
          <TouchableOpacity
            key={i}
            style={[styles.catCard, darkMode && styles.catCardDark]}
            onPress={() => navigation.navigate('Services')}
          >
            <Text style={styles.catIcono}>{cat.icono}</Text>
            <Text style={[styles.catLabel, darkMode && styles.textMuted]}>{cat.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Destacados */}
      <Text style={[styles.seccionTitulo, darkMode && styles.textLight]}>Destacados</Text>
      {DESTACADOS.map((item, i) => (
        <TouchableOpacity
          key={i}
          style={[styles.destacadoCard, darkMode && styles.destacadoCardDark]}
          onPress={() => navigation.navigate('Services')}
        >
          <Text style={styles.destacadoIcono}>{item.icono}</Text>
          <View style={styles.destacadoInfo}>
            <Text style={styles.destacadoBadge}>{item.titulo}</Text>
            <Text style={[styles.destacadoTitulo, darkMode && styles.textLight]}>{item.desc}</Text>
          </View>
          <Text style={styles.destacadoPrecio}>{item.precio}</Text>
        </TouchableOpacity>
      ))}

      {/* CTA */}
      <TouchableOpacity
        style={styles.ctaBtn}
        onPress={() => navigation.navigate('Services')}
      >
        <Text style={styles.ctaBtnText}>🔧 Ver todos los servicios</Text>
      </TouchableOpacity>

      <View style={{ height: 30 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container:       { flex: 1, backgroundColor: '#f1f5f9' },
  dark:            { backgroundColor: '#0f172a' },
  header:          { flexDirection: 'row', justifyContent: 'space-between',
                     alignItems: 'center', padding: 24, paddingTop: 48,
                     backgroundColor: '#2563EB' },
  headerDark:      { backgroundColor: '#1e3a8a' },
  saludo:          { color: '#bfdbfe', fontSize: 14 },
  nombre:          { color: '#fff', fontSize: 22, fontWeight: 'bold', textTransform: 'capitalize' },
  avatarCircle:    { width: 46, height: 46, borderRadius: 23,
                     backgroundColor: '#1d4ed8', justifyContent: 'center', alignItems: 'center' },
  avatarLetra:     { color: '#fff', fontSize: 20, fontWeight: 'bold' },
  banner:          { margin: 16, backgroundColor: '#1d4ed8', borderRadius: 20,
                     padding: 22, flexDirection: 'row', alignItems: 'center' },
  bannerTexto:     { flex: 1 },
  bannerTitulo:    { color: '#fff', fontSize: 17, fontWeight: 'bold', marginBottom: 4 },
  bannerSub:       { color: '#bfdbfe', fontSize: 13, marginBottom: 14 },
  bannerBtn:       { backgroundColor: '#fff', borderRadius: 10,
                     paddingHorizontal: 14, paddingVertical: 8, alignSelf: 'flex-start' },
  bannerBtnText:   { color: '#2563EB', fontWeight: 'bold', fontSize: 13 },
  bannerEmoji:     { fontSize: 52, marginLeft: 10 },
  seccionTitulo:   { fontSize: 17, fontWeight: 'bold', color: '#1e293b',
                     paddingHorizontal: 16, marginTop: 8, marginBottom: 12 },
  textLight:       { color: '#f1f5f9' },
  textMuted:       { color: '#94a3b8' },
  categoriasRow:   { flexDirection: 'row', paddingHorizontal: 12, gap: 10, marginBottom: 8 },
  catCard:         { flex: 1, backgroundColor: '#fff', borderRadius: 14,
                     alignItems: 'center', paddingVertical: 16, elevation: 2 },
  catCardDark:     { backgroundColor: '#1e293b' },
  catIcono:        { fontSize: 26, marginBottom: 6 },
  catLabel:        { fontSize: 12, color: '#475569', fontWeight: '500' },
  destacadoCard:   { marginHorizontal: 16, marginBottom: 10, backgroundColor: '#fff',
                     borderRadius: 14, padding: 16, flexDirection: 'row',
                     alignItems: 'center', elevation: 2 },
  destacadoCardDark: { backgroundColor: '#1e293b' },
  destacadoIcono:  { fontSize: 28, marginRight: 14 },
  destacadoInfo:   { flex: 1 },
  destacadoBadge:  { fontSize: 11, color: '#2563EB', fontWeight: 'bold',
                     backgroundColor: '#dbeafe', paddingHorizontal: 8,
                     paddingVertical: 2, borderRadius: 6, alignSelf: 'flex-start', marginBottom: 4 },
  destacadoTitulo: { fontSize: 15, fontWeight: '600', color: '#1e293b' },
  destacadoPrecio: { fontSize: 16, fontWeight: 'bold', color: '#16a34a' },
  ctaBtn:          { margin: 16, backgroundColor: '#2563EB', borderRadius: 14,
                     padding: 18, alignItems: 'center', elevation: 2 },
  ctaBtnText:      { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});