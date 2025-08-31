import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import CustomButton from '../components/CustomButton';

const features = [
  { id: '1', title: 'Wedding Checklist', screen: 'Checklist' },
  { id: '2', title: 'Venue Listing', screen: 'Venues' },
  { id: '3', title: 'Budget Calculator', screen: 'Budget' },
  { id: '4', title: 'Guest List', screen: 'Guests' },
];

const HomeScreen = ({ navigation }) => {
  const renderItem = ({ item }) => (
    <CustomButton
      title={item.title}
      onPress={() => navigation.navigate(item.screen)}
      style={{ marginBottom: 15 }}
    />
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Plan Your Perfect Day</Text>
      <FlatList
        data={features}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginBottom: 30,
  },
});

export default HomeScreen;