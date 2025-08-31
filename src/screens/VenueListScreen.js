import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, Picker, TextInput } from 'react-native';
import venues from '../data/venues';

const VenueListScreen = () => {
  const [filteredVenues, setFilteredVenues] = useState(venues);
  const [budget, setBudget] = useState('');
  const [capacity, setCapacity] = useState('');

  useEffect(() => {
    let result = venues;
    if (budget) {
      result = result.filter(venue => venue.price <= parseInt(budget));
    }
    if (capacity) {
      result = result.filter(venue => venue.capacity >= parseInt(capacity));
    }
    setFilteredVenues(result);
  }, [budget, capacity]);

  const renderItem = ({ item }) => (
    <View style={styles.venueItem}>
      <Text style={styles.venueName}>{item.name}</Text>
      <Text style={styles.venueDetail}>{item.location}</Text>
      <Text style={styles.venueDetail}>Price: ${item.price}</Text>
      <Text style={styles.venueDetail}>Capacity: {item.capacity} guests</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.filterContainer}>
        <TextInput
          style={styles.input}
          placeholder="Max Budget"
          keyboardType="numeric"
          value={budget}
          onChangeText={setBudget}
        />
        <TextInput
          style={styles.input}
          placeholder="Min Capacity"
          keyboardType="numeric"
          value={capacity}
          onChangeText={setCapacity}
        />
      </View>
      <FlatList
        data={filteredVenues}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  filterContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 10,
    backgroundColor: '#f8f4f4',
  },
  input: {
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    borderRadius: 5,
    paddingHorizontal: 10,
    width: '45%',
  },
  venueItem: {
    backgroundColor: '#fff',
    padding: 20,
    marginVertical: 8,
    marginHorizontal: 16,
    borderRadius: 10,
    elevation: 3,
  },
  venueName: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  venueDetail: {
    fontSize: 16,
    marginTop: 5,
  },
});

export default VenueListScreen;