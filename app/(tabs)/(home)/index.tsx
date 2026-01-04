import { View, Text, Button, Image, StyleSheet, FlatList, TouchableOpacity, Animated, TextInput, KeyboardAvoidingView, Platform, Keyboard, TouchableWithoutFeedback, Modal } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import React, { useRef, useState } from 'react';
import { Ionicons } from '@expo/vector-icons';

const houseListings = [
  {
    id: '1',
    title: 'Modern Family House',
    price: '$1,200/mo',
    image: require('../../../assets/images/house1.jpg'),
    location: 'Bondi Beach',
  },
  {
    id: '2',
    title: 'Cozy Beach Apartment',
    price: '$950/mo',
    image: require('../../../assets/images/house2.jpg'),
    location: 'North Bondi',
  },
  {
    id: '3',
    title: 'Luxury Villa',
    price: '$2,500/mo',
    image: require('../../../assets/images/house3.jpg'),
    location: 'Tamarama',
  },
  {
    id: '4',
    title: 'Sunny Studio',
    price: '$800/mo',
    image: require('../../../assets/images/house1.jpg'),
    location: 'Bondi Junction',
  },
  {
    id: '5',
    title: 'Spacious Townhouse',
    price: '$1,700/mo',
    image: require('../../../assets/images/house2.jpg'),
    location: 'Bronte',
  },
  {
    id: '6',
    title: 'Beachside Cottage',
    price: '$1,100/mo',
    image: require('../../../assets/images/house3.jpg'),
    location: 'Clovelly',
  },
  {
    id: '7',
    title: 'Modern Loft',
    price: '$1,300/mo',
    image: require('../../../assets/images/house1.jpg'),
    location: 'Bondi Beach',
  },
  {
    id: '8',
    title: 'Family Home',
    price: '$1,600/mo',
    image: require('../../../assets/images/house2.jpg'),
    location: 'Tamarama',
  },
  {
    id: '9',
    title: 'Garden Apartment',
    price: '$1,050/mo',
    image: require('../../../assets/images/house3.jpg'),
    location: 'North Bondi',
  }
];

function HouseCard({ item }: { item: typeof houseListings[0] }) {
  return (
    <View style={styles.card}>
      <Image source={item.image} style={styles.cardImage} resizeMode="cover" />
      <View style={styles.cardContent}>
        <Text style={styles.cardTitle}>{item.title}</Text>
        <Text style={styles.cardLocation}>{item.location}</Text>
        <Text style={styles.cardPrice}>{item.price}</Text>
      </View>
    </View>
  );
}

export default function HomeScreen1() {
  const router = useRouter();
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchText, setSearchText] = useState('');
  const inputWidth = useRef(new Animated.Value(56)).current;
  const [filterModalVisible, setFilterModalVisible] = useState(false);

  const handleSearchFab = () => {
    setSearchOpen(true);
    Animated.timing(inputWidth, {
      toValue: 220,
      duration: 250,
      useNativeDriver: false,
    }).start();
  };

  const handleCloseSearch = () => {
    Animated.timing(inputWidth, {
      toValue: 56,
      duration: 200,
      useNativeDriver: false,
    }).start(() => setSearchOpen(false));
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }} edges={["top", "left", "right"]}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 32}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
          <View style={{ flex: 1 }}>
            <FlatList
              data={houseListings}
              keyExtractor={item => item.id}
              renderItem={({ item }) => <HouseCard item={item} />}
              contentContainerStyle={{ padding: 16, paddingBottom: 120 }}
              showsVerticalScrollIndicator={false}
              keyboardShouldPersistTaps="handled"
            />
            {/* Floating Action Buttons */}
            <View style={styles.fabContainer}>
              {/* Request View FAB */}
              <TouchableOpacity style={[styles.fab, styles.fabLeft]} onPress={() => router.push('/(tabs)/views')}>
                <Ionicons name="eye-outline" size={24} color="#fff" />
              </TouchableOpacity>
              {/* Filter FAB */}
              <TouchableOpacity style={[styles.fab, styles.fabRight]} onPress={() => setFilterModalVisible(true)}>
                <Ionicons name="search-outline" size={24} color="#fff" />
              </TouchableOpacity>
            </View>
          </View>
        </TouchableWithoutFeedback>
        {/* Filter Modal - moved outside TouchableWithoutFeedback */}
        <Modal
          visible={filterModalVisible}
          animationType="slide"
          transparent={true}
          onRequestClose={() => setFilterModalVisible(false)}
          presentationStyle="overFullScreen"
        >
          <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 32}
            style={{ flex: 1, justifyContent: 'flex-end' }}
          >
            <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
              <View style={styles.modalOverlay}>
                <View style={styles.modalContent}>
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                    <Text style={{ fontSize: 20, fontWeight: 'bold' }}>Property Filters</Text>
                    <TouchableOpacity onPress={() => {
                      setTimeout(() => setFilterModalVisible(false), 150);
                    }}>
                      <Ionicons name="close-outline" size={28} color="#0a7ea4" />
                    </TouchableOpacity>
                  </View>
                  {/* Filter Controls */}
                  <Text style={{ fontWeight: 'bold', marginBottom: 8 }}>Bedrooms</Text>
                  <View style={{ flexDirection: 'row', marginBottom: 16 }}>
                    {[1, 2, 3, 4].map(num => (
                      <TouchableOpacity key={num} style={styles.filterPill}>
                        <Text style={{ color: '#fff' }}>{num}+</Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                  <Text style={{ fontWeight: 'bold', marginBottom: 8 }}>Location</Text>
                  <TextInput style={styles.modalInput} placeholder="Enter location" placeholderTextColor="#888" />
                  <Text style={{ fontWeight: 'bold', marginVertical: 8 }}>Amount Range</Text>
                  <View style={{ flexDirection: 'row', gap: 8, marginBottom: 16 }}>
                    <TextInput style={[styles.modalInput, { flex: 1 }]} placeholder="Min" keyboardType="numeric" placeholderTextColor="#888" />
                    <TextInput style={[styles.modalInput, { flex: 1 }]} placeholder="Max" keyboardType="numeric" placeholderTextColor="#888" />
                  </View>
                  <TouchableOpacity style={styles.applyButton} onPress={() => {
                    setTimeout(() => setFilterModalVisible(false), 150);
                  }}>
                    <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 16 }}>Apply Filters</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </TouchableWithoutFeedback>
          </KeyboardAvoidingView>
        </Modal>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 18,
    marginBottom: 18,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
  },
  cardImage: {
    width: '100%',
    height: 160,
  },
  cardContent: {
    padding: 14,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  cardLocation: {
    fontSize: 14,
    color: '#888',
    marginBottom: 6,
  },
  cardPrice: {
    fontSize: 16,
    color: '#0a7ea4',
    fontWeight: '600',
  },
  fabContainer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 32,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 32,
    pointerEvents: 'box-none',
  },
  fab: {
    height: 56,
    borderRadius: 28,
    backgroundColor: '#0a7ea4',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 6,
    shadowColor: '#0a7ea4',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.18,
    shadowRadius: 8,
  },
  fabLeft: {
    width: 56,
  },
  fabRight: {
    alignSelf: 'flex-end',
    overflow: 'hidden',
    marginLeft: 12,
  },
  fabIcon: {
    fontSize: 24,
    color: '#fff',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.25)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    minHeight: 340,
  },
  filterPill: {
    backgroundColor: '#0a7ea4',
    borderRadius: 16,
    paddingVertical: 8,
    paddingHorizontal: 18,
    marginRight: 10,
  },
  modalInput: {
    backgroundColor: '#f2f6fa',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 16,
    marginBottom: 8,
    color: '#222',
  },
  applyButton: {
    backgroundColor: '#0a7ea4',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 8,
  },
});
