// App.js
import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";

const STUDENT_NAME = "Hanad Hassan";
const STUDENT_ID = "101337849";

export default function App() {
  const [currentScreen, setCurrentScreen] = useState("Main"); // "Main" or "About"

  if (currentScreen === "About") {
    return (
      <AboutScreen
        studentName={STUDENT_NAME}
        studentId={STUDENT_ID}
        onBack={() => setCurrentScreen("Main")}
      />
    );
  }

  return (
    <MainScreen onNavigateToAbout={() => setCurrentScreen("About")} />
  );
}

function MainScreen({ onNavigateToAbout }) {
  const [hoursWorked, setHoursWorked] = useState("");
  const [hourlyRate, setHourlyRate] = useState("");
  const [taxRate, setTaxRate] = useState("");

  const [pay, setPay] = useState(null);
  const [overtimePay, setOvertimePay] = useState(null);
  const [totalPay, setTotalPay] = useState(null);
  const [tax, setTax] = useState(null);

  const [errorMessage, setErrorMessage] = useState("");

  const clearResults = () => {
    setPay(null);
    setOvertimePay(null);
    setTotalPay(null);
    setTax(null);
  };

  const handleCalculate = () => {
    setErrorMessage("");
    clearResults();

    if (!hoursWorked || !hourlyRate || !taxRate) {
      setErrorMessage("Please fill in all fields.");
      return;
    }

    const hours = parseFloat(hoursWorked);
    const rate = parseFloat(hourlyRate);
    let taxRateNumber = parseFloat(taxRate);

    if (
      isNaN(hours) ||
      isNaN(rate) ||
      isNaN(taxRateNumber) ||
      hours < 0 ||
      rate < 0 ||
      taxRateNumber < 0
    ) {
      setErrorMessage("Please enter valid non-negative numbers.");
      return;
    }

    // If user entered tax rate like "20" treat it as 20% => 0.20
    if (taxRateNumber > 1) {
      taxRateNumber = taxRateNumber / 100;
    }

    let basePay = 0;
    let overtime = 0;

    if (hours <= 40) {
      basePay = hours * rate;
      overtime = 0;
    } else {
      basePay = 40 * rate;
      const overtimeHours = hours - 40;
      overtime = overtimeHours * rate * 1.5;
    }

    const total = basePay + overtime;
    const calculatedTax = total * taxRateNumber;

    setPay(basePay);
    setOvertimePay(overtime);
    setTotalPay(total);
    setTax(calculatedTax);
  };

  const handleClearAll = () => {
    setHoursWorked("");
    setHourlyRate("");
    setTaxRate("");
    setErrorMessage("");
    clearResults();
  };

  const formatMoney = (value) =>
    value !== null ? value.toFixed(2) : "";

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <Text style={styles.title}>Pay Calculator</Text>
        <Text style={styles.subtitle}>
          Enter your work details and tax rate to calculate pay, overtime,
          total pay, and tax.
        </Text>

        {/* Inputs */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Input Data</Text>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Number of hours worked</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g. 42"
              keyboardType="numeric"
              value={hoursWorked}
              onChangeText={setHoursWorked}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Hourly rate</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g. 15.5"
              keyboardType="numeric"
              value={hourlyRate}
              onChangeText={setHourlyRate}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>
              Tax rate (decimal or %, e.g. 0.2 or 20)
            </Text>
            <TextInput
              style={styles.input}
              placeholder="e.g. 0.2 or 20"
              keyboardType="numeric"
              value={taxRate}
              onChangeText={setTaxRate}
            />
          </View>

          {errorMessage ? (
            <Text style={styles.errorText}>{errorMessage}</Text>
          ) : null}

          <View style={styles.buttonRow}>
            <TouchableOpacity style={styles.buttonPrimary} onPress={handleCalculate}>
              <Text style={styles.buttonText}>Calculate</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.buttonSecondary} onPress={handleClearAll}>
              <Text style={styles.buttonSecondaryText}>Clear</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Results */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Results</Text>

          <View style={styles.resultRow}>
            <Text style={styles.resultLabel}>Base pay:</Text>
            <Text style={styles.resultValue}>
              {pay !== null ? `$ ${formatMoney(pay)}` : "--"}
            </Text>
          </View>

          <View style={styles.resultRow}>
            <Text style={styles.resultLabel}>Overtime pay:</Text>
            <Text style={styles.resultValue}>
              {overtimePay !== null ? `$ ${formatMoney(overtimePay)}` : "--"}
            </Text>
          </View>

          <View style={styles.resultRow}>
            <Text style={styles.resultLabel}>Total pay:</Text>
            <Text style={styles.resultValue}>
              {totalPay !== null ? `$ ${formatMoney(totalPay)}` : "--"}
            </Text>
          </View>

          <View style={styles.resultRow}>
            <Text style={styles.resultLabel}>Tax (on total pay):</Text>
            <Text style={styles.resultValue}>
              {tax !== null ? `$ ${formatMoney(tax)}` : "--"}
            </Text>
          </View>

          <Text style={styles.noteText}>
            Note: Tax is calculated on the total pay (base pay + overtime pay),
            as required in Assignment 2.
          </Text>
        </View>

        {/* About navigation */}
        <TouchableOpacity
          style={styles.aboutButton}
          onPress={onNavigateToAbout}
        >
          <Text style={styles.aboutButtonText}>Go to About Screen</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

function AboutScreen({ studentName, studentId, onBack }) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.aboutContainer}>
        <Text style={styles.title}>About</Text>
        <Text style={styles.subtitle}>
          This screen shows the student information as required.
        </Text>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Student Details</Text>

          <View style={styles.resultRow}>
            <Text style={styles.resultLabel}>Name:</Text>
            <Text style={styles.resultValue}>{studentName}</Text>
          </View>

          <View style={styles.resultRow}>
            <Text style={styles.resultLabel}>Student ID:</Text>
            <Text style={styles.resultValue}>{studentId}</Text>
          </View>
        </View>

        <TouchableOpacity style={styles.buttonPrimary} onPress={onBack}>
          <Text style={styles.buttonText}>Back to Main Screen</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

// Styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f2f4f8",
  },
  scrollContainer: {
    padding: 16,
    paddingBottom: 32,
  },
  aboutContainer: {
    flex: 1,
    padding: 16,
    justifyContent: "flex-start",
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 6,
    textAlign: "center",
    color: "#1a2942",
  },
  subtitle: {
    fontSize: 14,
    color: "#5f6a7d",
    textAlign: "center",
    marginBottom: 16,
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 10,
    padding: 16,
    marginVertical: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 10,
    color: "#1a2942",
  },
  inputGroup: {
    marginBottom: 12,
  },
  label: {
    fontSize: 14,
    color: "#28313f",
    marginBottom: 4,
  },
  input: {
    borderWidth: 1,
    borderColor: "#c4c9d4",
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
    backgroundColor: "#f9fafb",
    fontSize: 14,
  },
  errorText: {
    color: "#b00020",
    marginTop: 8,
    fontSize: 13,
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 14,
  },
  buttonPrimary: {
    flex: 1,
    backgroundColor: "#1f6feb",
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
    marginRight: 8,
  },
  buttonSecondary: {
    flex: 1,
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#1f6feb",
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
    marginLeft: 8,
  },
  buttonText: {
    color: "#ffffff",
    fontWeight: "600",
    fontSize: 15,
  },
  buttonSecondaryText: {
    color: "#1f6feb",
    fontWeight: "600",
    fontSize: 15,
  },
  resultRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 4,
  },
  resultLabel: {
    fontSize: 15,
    color: "#28313f",
  },
  resultValue: {
    fontSize: 15,
    fontWeight: "600",
    color: "#1a2942",
  },
  noteText: {
    marginTop: 10,
    fontSize: 12,
    color: "#7a8191",
  },
  aboutButton: {
    marginTop: 12,
    paddingVertical: 12,
    borderRadius: 8,
    backgroundColor: "#0c9c5a",
    alignItems: "center",
  },
  aboutButtonText: {
    color: "#ffffff",
    fontSize: 15,
    fontWeight: "600",
  },
});
