import React, { useState, useEffect } from 'react';
import { 
  View, Text, FlatList, StyleSheet, TouchableOpacity, 
  ActivityIndicator, StatusBar, SafeAreaView 
} from 'react-native';
import { useApp } from '../context/AppContext';
import { supabase } from '../lib/supabase';

export default function ServicesScreen({ route, navigation }) {
  const { darkMode } = useApp();
  const [servicios, setServicios] = useState([]);
  const [cargando, setCargando] = useState(true);
  
  // Recibimos la categoría seleccionada desde la Home (si existe)
  const categoryFilter = route.params?.category;

  useEffect(() => {
    cargarServicios();
  }, [categoryFilter]);

  const cargarServicios = async () => {
    setCargando(true);
    try {
      let query = supabase.from('servicios').select('*');

      // Si venimos de la Home con una categoría, filtramos en la base de datos
      if (categoryFilter) {
        query = query.eq('categoria', categoryFilter);
      }

      const { data, error } = await query;

      if (error) {
        console.log('❌ Supabase Error:', error.message);
      } else {
        setServicios(data);
      }
    } catch (err) {
      console.log('--- Network Error ---', err);
    } finally {
      setCargando(false);
    }
  };

  const renderItem = ({ item }) => (
    
    <TouchableOpacity
      activeOpacity={0.7}
      style={[styles.card, darkMode && styles.cardDark]}
      onPress={() => navigation.navigate('ServiceDetail', { servicio: item })}
    >
      <View style={[styles.iconWrapper, { backgroundColor: darkMode ? '#334155' : '#F1F5F9' }]}>
        <Text style={styles.icono}>{item.icono || '🛠️'}</Text>
      </View>
      
      <View style={styles.infoContainer}>
        <Text style={[styles.nombre, darkMode && styles.textLight]}>{item.nombre}</Text>
        <Text style={[styles.categoria, darkMode && styles.textMuted]}>
          {item.categoria || 'Servicio Técnico'}
        </Text>
        <Text style={styles.precio}>{item.precio}</Text>
      </View>

      <View style={styles.arrowContainer}>
        <Text style={{ color: '#94A3B8', fontSize: 18 }}>→</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={[styles.container, darkMode && styles.dark]}>
      <StatusBar barStyle={darkMode ? 'light-content' : 'dark-content'} />
      
      {/* Header de la Pantalla */}
      <View style={styles.header}>
        <Text style={[styles.title, darkMode && styles.textLight]}>
          {categoryFilter ? categoryFilter : 'Todos los servicios'}
        </Text>
        {categoryFilter && (
          <TouchableOpacity onPress={() => navigation.setParams({ category: null })}>
            <Text style={styles.clearFilter}>Ver todos</Text>
          </TouchableOpacity>
        )}
      </View>

      {cargando ? (
        <View style={styles.loaderContainer}>
          <ActivityIndicator size="large" color="#2563EB" />
          <Text style={[styles.loaderText, darkMode && styles.textMuted]}>Buscando expertos...</Text>
        </View>
      ) : (
        <FlatList
          data={servicios}
          keyExtractor={item => String(item.id)}
          renderItem={renderItem}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>No encontramos servicios por ahora.</Text>
            </View>
          }
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  dark: { backgroundColor: '#0F172A' },
  
  header: {
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end'
  },
  title: { fontSize: 28, fontWeight: '800', color: '#1E293B', letterSpacing: -0.5 },
  clearFilter: { color: '#2563EB', fontWeight: '600', marginBottom: 5 },
  
  listContent: { paddingHorizontal: 20, paddingTop: 15, paddingBottom: 30 },
  
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    borderRadius: 24,
    padding: 16,
    marginBottom: 16,
    // Sombras muy sutiles para diseño moderno
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 10,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  cardDark: { backgroundColor: '#1E293B', borderColor: '#334155' },
  
  iconWrapper: {
    width: 65,
    height: 65,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  icono: { fontSize: 32 },
  
  infoContainer: { flex: 1, marginLeft: 16 },
  nombre: { fontSize: 17, fontWeight: '700', color: '#1E293B', marginBottom: 2 },
  categoria: { fontSize: 13, color: '#64748B', marginBottom: 6 },
  precio: { fontSize: 15, fontWeight: '800', color: '#10B981' },
  
  arrowContainer: { marginLeft: 10 },
  
  textLight: { color: '#F8FAFC' },
  textMuted: { color: '#94A3B8' },

  loaderContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  loaderText: { marginTop: 12, fontSize: 14, fontWeight: '500' },

  emptyContainer: { alignItems: 'center', marginTop: 50 },
  emptyText: { color: '#64748B', fontSize: 16 }
});