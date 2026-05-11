import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useApp } from '../context/AppContext';
import { supabase } from '../lib/supabase';

export default function ServicesScreen({ navigation }) {
  const { darkMode } = useApp();
  const [servicios, setServicios] = useState([]);
  const [cargando, setCargando]   = useState(true);

  useEffect(() => {
    cargarServicios();
  }, []);

const cargarServicios = async () => {
  setCargando(true);
  try {
    const { data, error, status } = await supabase
      .from('servicios')
      .select('*');

    if (error) {
      // This will tell you if it's a 403 (Auth), 404, or a connection timeout
      console.log('❌ Supabase Error:', error.message, 'Status:', status);
    } else {
      setServicios(data);
    }
  } catch (err) {
    // This catches the "Network request failed" TypeError
    console.log('--- Network Error Details ---');
    console.log(err); 
  } finally {
    setCargando(false);
  }
};

  return (
    <View style={[styles.container, darkMode && styles.dark]}>
      <Text style={[styles.title, darkMode && styles.textLight]}>Servicios</Text>
      <FlatList
        data={servicios}
        keyExtractor={item => String(item.id)}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate('ServiceDetail', { servicio: item })}
          >
            <Text style={styles.icono}>{item.icono}</Text>
            <View>
              <Text style={styles.nombre}>{item.nombre}</Text>
              <Text style={styles.precio}>{item.precio}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f1f5f9', padding: 16 },
  center:    { justifyContent: 'center', alignItems: 'center' },
  dark:      { backgroundColor: '#1e293b' },
  title:     { fontSize: 24, fontWeight: 'bold', marginBottom: 16, color: '#1e293b' },
  textLight: { color: '#f1f5f9' },
  card:      { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff',
              borderRadius: 12, padding: 16, marginBottom: 12, elevation: 2, gap: 16 },
  icono:     { fontSize: 30 },
  nombre:    { fontSize: 16, fontWeight: '600', color: '#1e293b' },
  precio:    { fontSize: 14, color: '#2563EB', marginTop: 4 },
});