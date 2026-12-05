
import React, { useState } from "react";
import { View, Text, TextInput, Button, Alert, Platform } from "react-native";
import { collection, addDoc } from "firebase/firestore";
import { db } from "./firebase";

export default function InfoScreen({ navigation }) {
  const [fullName, setFullName] = useState("");
  const [campus, setCampus] = useState("");
  const [college, setCollege] = useState("");

  const showMessage = (title, message) => {
    if (Platform.OS === "web") {
      window.alert(`${title}: ${message}`);
    } else {
      Alert.alert(title, message);
    }
  };

  const saveInfo = async () => {
    console.log("Save button pressed");

    if (!fullName.trim() || !campus.trim() || !college.trim()) {
      showMessage("Missing information", "Please complete all fields.");
      return;
    }

    try {
      console.log("Attempting to save to Firestore");

      await addDoc(collection(db, "studentInfo"), {
        fullName: fullName.trim(),
        campus: campus.trim(),
        college: college.trim()
      });

      console.log("Information saved successfully");

      showMessage("Success", "Student information saved!");

      setFullName("");
      setCampus("");
      setCollege("");

    } catch (error) {
      console.error("Firestore error:", error);
      showMessage("Error", error.message);
    }
  };

  return (
    <View style={{ flex: 1, justifyContent: "center", padding: 20 }}>
      <Text style={{ fontSize: 22, marginBottom: 20 }}>
        Student Information
      </Text>

      <TextInput
        placeholder="Full Name"
        value={fullName}
        onChangeText={setFullName}
        style={{ borderWidth: 1, padding: 10, marginBottom: 10 }}
      />

      <TextInput
        placeholder="Campus"
        value={campus}
        onChangeText={setCampus}
        style={{ borderWidth: 1, padding: 10, marginBottom: 10 }}
      />

      <TextInput
        placeholder="College"
        value={college}
        onChangeText={setCollege}
        style={{ borderWidth: 1, padding: 10, marginBottom: 10 }}
      />
      <Button
      title="Find a Lift"
     onPress={() => navigation.navigate("FindLift")}
      />
      <Button title="Save Information" onPress={saveInfo} />
    </View>
  );
}
