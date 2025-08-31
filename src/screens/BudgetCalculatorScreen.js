import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import CustomButton from '../components/CustomButton';

const BudgetCalculatorScreen = () => {
  const [totalBudget, setTotalBudget] = useState('');
  const [budgetSplit, setBudgetSplit] = useState(null);

  const calculateSplit = () => {
    const budget = parseFloat(totalBudget);
    if (isNaN(budget) || budget <= 0) {
      setBudgetSplit(null);
      return;
    }
    setBudgetSplit({
      venue: budget * 0.4, // 40%
      catering: budget * 0.3, // 30%
      decor: budget * 0.15, // 15%
      other: budget * 0.15, // 15%
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Enter Your Total Wedding Budget</Text>
      <TextInput
        style={styles.input}
        placeholder="e.g., 20000"
        keyboardType="numeric"
        value={totalBudget}
        onChangeText={setTotalBudget}
      />
      <CustomButton title="Calculate" onPress={calculateSplit} />

      {budgetSplit && (
        <View style={styles.resultContainer}>
          <Text style={styles.resultTitle}>Budget Breakdown:</Text>
          <Text style={styles.resultText}>Venue: ${budgetSplit.venue.toFixed(2)}</Text>
          <Text style={styles.resultText}>Catering: ${budgetSplit.catering.toFixed(2)}</Text>
          <Text style={styles.resultText}>Decor: ${budgetSplit.decor.toFixed(2)}</Text>
          <Text style={styles.resultText}>Other: ${budgetSplit.other.toFixed(2)}</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  label: {
    fontSize: 18,
    marginBottom: 10,
  },
  input: {
    height: 50,
    borderColor: '#ddd',
    borderWidth: 1,
    borderRadius: 10,
    marginBottom: 20,
    paddingLeft: 15,
  },
  resultContainer: {
    marginTop: 30,
    padding: 20,
    backgroundColor: '#f8f4f4',
    borderRadius: 10,
  },
  resultTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  resultText: {
    fontSize: 18,
    marginBottom: 5,
  },
});

export default BudgetCalculatorScreen;