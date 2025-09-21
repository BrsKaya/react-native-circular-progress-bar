import { Text, View, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import React, { useState } from "react";
import CircleProgress from "../animation/CircleProgress";

export default function Index() {
  const [inputValue, setInputValue] = useState("");
  const [progressValue, setProgressValue] = useState(80);

  const handleApply = () => {
    const numValue = parseFloat(inputValue);
    if (!isNaN(numValue) && numValue >= 0 && numValue <= 100) {
      setProgressValue(numValue);
    }
  };

  const handleReset = () => {
    setProgressValue(0);
    setInputValue("");
  };

  return (
    <SafeAreaView
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        paddingHorizontal: 20,
        backgroundColor: '#F8EEE2'
      }}
    >
      <CircleProgress
        width={300}
        value={progressValue}
        strokeWidth={25}
      />
      
      <View style={styles.controlsContainer}>
        <TextInput
          style={[styles.input, { color: "#8A8D56" }]}
          value={inputValue}
          onChangeText={setInputValue}
          keyboardType="numeric"
          maxLength={3}
        />
        
        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.applyButton} onPress={handleApply}>
            <Text style={styles.buttonText}>Apply</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.resetButton} onPress={handleReset}>
            <Text style={styles.buttonText}>Reset</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  controlsContainer: {
    marginTop: 40,
    width: "100%",
    alignItems: "center",
  },
  input: {
    borderWidth: 2,
    borderColor: "#8A8D56",
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 20,
    fontSize: 30,
    width: "60%",
    textAlign: "center",
    marginBottom: 20,
  },
  buttonContainer: {
    flexDirection: "row",
    gap: 30,
  },
  applyButton: {
    backgroundColor: "#8A8D56",
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 10,
  },
  resetButton: {
    backgroundColor: "#C9CC99",
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 10,
  },
  buttonText: {
    color: "white",
    fontSize: 20,
    fontWeight: "bold",
  },
});
