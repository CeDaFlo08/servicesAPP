import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  Dimensions
} from 'react-native';
import { useApp } from '../context/AppContext';

const { width } = Dimensions.get('window');

const CATEGORIAS = [
  { icono: '💻', label: 'Cómputo', color: '#EEF2FF' },
  { icono: '📱', label: 'Móviles', color: '#FEF2F2' },
  { icono: '🔧', label: 'Soporte', color: '#F0FDF4' },
  { icono: '🌐', label: 'Redes', color: '#EFF6FF' },
];

const DESTACADOS = [
  { icono: '⭐', titulo: 'MEJOR VALORADO', desc: 'Reparación de PC', precio: '$300' },
  { icono: '🔥', titulo: 'MÁS SOLICITADO', desc: 'Soporte a domicilio', precio: '$500' },
];

export default function HomeScreen({ navigation }) {
  const { user, darkMode } = useApp();
  
  // Lógica de saludo dinámica
  const hora = new Date().getHours();
  const saludo = hora < 12 ? 'Buen día' : hora < 18 ? 'Buenas tardes' : 'Buenas noches';
  const nombre = user?.email?.split('@')[0] || 'Usuario';

  return (
    <ScrollView
      style={[styles.container, darkMode && styles.dark]}
      showsVerticalScrollIndicator={false}
    >
      <StatusBar barStyle={darkMode ? 'light-content' : 'dark-content'} />

      {/* --- HEADER --- */}
      <View style={styles.header}>
        <View>
          <Text style={[styles.saludo, darkMode && styles.textMuted]}>{saludo},</Text>
          <Text style={[styles.nombre, darkMode && styles.textLight]}>{nombre} ✨</Text>
        </View>
        <TouchableOpacity 
          style={[styles.avatarCircle, darkMode && styles.avatarCircleDark]}
          onPress={() => navigation.navigate('Profile')}
        >
          <Text style={styles.avatarLetra}>{nombre[0].toUpperCase()}</Text>
        </TouchableOpacity>
      </View>

      {/* --- BANNER PRINCIPAL --- */}
      <View style={styles.banner}>
        <View style={styles.bannerTexto}>
          <Text style={styles.bannerTitulo}>¿Algo no funciona?</Text>
          <Text style={styles.bannerSub}>Encuentra expertos en tecnología en minutos.</Text>
          <TouchableOpacity
            style={styles.bannerBtn}
            activeOpacity={0.8}
            onPress={() => navigation.navigate('Services')}
          >
            <Text style={styles.bannerBtnText}>Explorar servicios</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* --- SECCIÓN CATEGORÍAS --- */}
      <Text style={[styles.seccionTitulo, darkMode && styles.textLight]}>Categorías</Text>
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false} 
        contentContainerStyle={styles.categoriasRow}
      >
        {CATEGORIAS.map((cat, i) => (
          <TouchableOpacity 
            key={i} 
            style={[styles.catCard, darkMode && styles.catCardDark]}
            onPress={() => navigation.navigate('Services', { category: cat.label })}
          >
            <View style={[styles.catIconContainer, { backgroundColor: cat.color }]}>
              <Text style={styles.catIcono}>{cat.icono}</Text>
            </View>
            <Text style={[styles.catLabel, darkMode && styles.textMuted]}>{cat.label}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* --- SECCIÓN DESTACADOS --- */}
      <Text style={[styles.seccionTitulo, { marginTop: 25 }, darkMode && styles.textLight]}>
        Servicios Populares
      </Text>
      <View style={styles.destacadosContainer}>
        {DESTACADOS.map((item, i) => (
          <TouchableOpacity 
            key={i} 
            style={[styles.destacadoCard, darkMode && styles.destacadoCardDark]}
            onPress={() => navigation.navigate('Services')}
          >
            <View style={styles.destacadoInfo}>
              <Text style={styles.destacadoBadge}>{item.titulo}</Text>
              <Text style={[styles.destacadoTitulo, darkMode && styles.textLight]}>{item.desc}</Text>
              <Text style={styles.destacadoPrecio}>{item.precio}</Text>
            </View>
            <Text style={styles.destacadoEmoji}>{item.icono}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Espaciador final para que el scroll se sienta bien */}
      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#FFFFFF' 
  },
  dark: { 
    backgroundColor: '#0F172A' 
  },
  
  // Header Estilizado
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 20,
  },
  saludo: { 
    fontSize: 15, 
    color: '#64748B', 
    fontWeight: '500' 
  },
  nombre: { 
    fontSize: 26, 
    fontWeight: '800', 
    color: '#1E293B', 
    letterSpacing: -0.5,
    textTransform: 'capitalize' 
  },
  avatarCircle: { 
    width: 48, 
    height: 48, 
    borderRadius: 16, 
    backgroundColor: '#F1F5F9', 
    justifyContent: 'center', 
    alignItems: 'center',
    borderWidth: 1, 
    borderColor: '#E2E8F0' 
  },
  avatarCircleDark: {
    backgroundColor: '#1E293B',
    borderColor: '#334155'
  },
  avatarLetra: { 
    color: '#2563EB', 
    fontSize: 18, 
    fontWeight: 'bold' 
  },

  // Banner con Sombras Soft
  banner: {
    marginHorizontal: 20,
    backgroundColor: '#2563EB',
    borderRadius: 24,
    padding: 24,
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 8,
    marginBottom: 30,
  },
  bannerTitulo: { 
    color: '#FFF', 
    fontSize: 20, 
    fontWeight: 'bold', 
    marginBottom: 8 
  },
  bannerSub: { 
    color: '#DBEAFE', 
    fontSize: 14, 
    marginBottom: 20, 
    lineHeight: 20 
  },
  bannerBtn: { 
    backgroundColor: '#FFF', 
    borderRadius: 12, 
    paddingVertical: 12, 
    paddingHorizontal: 20, 
    alignSelf: 'flex-start' 
  },
  bannerBtnText: { 
    color: '#2563EB', 
    fontWeight: '700', 
    fontSize: 14 
  },

  // Títulos de sección
  seccionTitulo: { 
    fontSize: 19, 
    fontWeight: '700', 
    color: '#1E293B', 
    paddingHorizontal: 24, 
    marginBottom: 15 
  },
  textLight: { color: '#F8FAFC' },
  textMuted: { color: '#94A3B8' },

  // Categorías Horizontales
  categoriasRow: { 
    paddingLeft: 24, 
    paddingRight: 10, 
    gap: 12 
  },
  catCard: { 
    alignItems: 'center', 
    backgroundColor: '#F8FAFC', 
    padding: 12, 
    borderRadius: 22, 
    width: 95,
    borderWidth: 1,
    borderColor: '#F1F5F9'
  },
  catCardDark: { 
    backgroundColor: '#1E293B', 
    borderColor: '#334155' 
  },
  catIconContainer: { 
    padding: 12, 
    borderRadius: 16, 
    marginBottom: 8 
  },
  catIcono: { 
    fontSize: 24 
  },
  catLabel: { 
    fontSize: 12, 
    fontWeight: '600', 
    color: '#475569' 
  },

  // Tarjetas de Destacados
  destacadosContainer: { 
    paddingHorizontal: 20 
  },
  destacadoCard: {
    backgroundColor: '#FFF',
    borderRadius: 20,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#F1F5F9',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2
  },
  destacadoCardDark: { 
    backgroundColor: '#1E293B', 
    borderColor: '#334155' 
  },
  destacadoInfo: { 
    flex: 1 
  },
  destacadoBadge: { 
    fontSize: 10, 
    fontWeight: '800', 
    color: '#2563EB', 
    letterSpacing: 1, 
    marginBottom: 6 
  },
  destacadoTitulo: { 
    fontSize: 16, 
    fontWeight: '700', 
    color: '#1E293B', 
    marginBottom: 4 
  },
  destacadoPrecio: { 
    fontSize: 14, 
    fontWeight: '600', 
    color: '#10B981' 
  },
  destacadoEmoji: { 
    fontSize: 32 
  },
});