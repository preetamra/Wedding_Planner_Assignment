import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Keyboard,
} from 'react-native';

const GuestListScreen = () => {
  const [guests, setGuests] = useState([]);
  const [guestName, setGuestName] = useState('');

  const addGuest = () => {
    if (guestName.trim()) {
      const newId = guests.length > 0 ? Math.max(...guests.map(g => g.id)) + 1 : 1;
      setGuests([
        ...guests,
        { id: newId, name: guestName, rsvp: 'Pending' },
      ]);
      setGuestName('');
      Keyboard.dismiss(); // Dismiss the keyboard after adding a guest
    }
  };

  const updateRsvp = (id, newRsvp) => {
    setGuests(
      guests.map((guest) =>
        guest.id === id ? { ...guest, rsvp: newRsvp } : guest
      )
    );
  };

  const RsvpButtons = ({ guest }) => {
    const statuses = ['Attending', 'Not Attending', 'Pending'];
    return (
      <View style={styles.rsvpContainer}>
        {statuses.map((status) => (
          <TouchableOpacity
            key={status}
            style={[
              styles.rsvpButton,
              guest.rsvp === status && styles.rsvpButtonSelected,
            ]}
            onPress={() => updateRsvp(guest.id, status)}
          >
            <Text
              style={[
                styles.rsvpButtonText,
                guest.rsvp === status && styles.rsvpButtonTextSelected,
              ]}
            >
              {status}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    );
  };

  const renderItem = ({ item }) => (
    <View style={styles.guestItem}>
      <Text style={styles.guestName}>{item.name}</Text>
      <RsvpButtons guest={item} />
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Guest Name"
          value={guestName}
          onChangeText={setGuestName}
          onSubmitEditing={addGuest} // Allows adding by pressing return
        />
        <TouchableOpacity style={styles.addButton} onPress={addGuest}>
          <Text style={styles.addButtonText}>Add</Text>
        </TouchableOpacity>
      </View>
      <FlatList
        data={guests}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        keyboardShouldPersistTaps="handled" // Ensures list is scrollable when keyboard is up
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  inputContainer: {
    flexDirection: 'row',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  input: {
    flex: 1,
    height: 50,
    backgroundColor: '#f8f8f8',
    borderColor: '#ddd',
    borderWidth: 1,
    borderRadius: 10,
    paddingLeft: 15,
    fontSize: 16,
  },
  addButton: {
    backgroundColor: '#d19f88',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginLeft: 10,
    borderRadius: 10,
  },
  addButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  guestItem: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  guestName: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 10,
  },
  rsvpContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  rsvpButton: {
    flex: 1,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: '#d19f88',
    borderRadius: 8,
    alignItems: 'center',
    marginHorizontal: 4,
  },
  rsvpButtonSelected: {
    backgroundColor: '#d19f88',
  },
  rsvpButtonText: {
    color: '#d19f88',
    fontWeight: '500',
    fontSize: 12,
  },
  rsvpButtonTextSelected: {
    color: '#fff',
  },
});

export default GuestListScreen;