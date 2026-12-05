import React, { useState } from "react";
import { View, Text, TextInput, Button, Alert, Platform, ScrollView } from "react-native";
import { collection, addDoc } from "firebase/firestore";
import { db, auth } from "./firebase";

export default function DriverScreen() {
  const [fullName, setFullName] = useState("");
  const [campus, setCampus] = useState("");
  const [college, setCollege] = useState("");
  const [vehicle, setVehicle] = useState("");
  const [registration, setRegistration] = useState("");
  const [seats, setSeats] = useState("");

  const showMessage = (title, message) => {
    if (Platform.OS === "web") {
      window.alert(`${title}: ${message}`);
    } else {
      Alert.alert(title, message);
    }
  };

  const saveDriver = async () => {
    if (!fullName || !campus || !college ||
        !vehicle || !registration || !seats) {
      showMessage("Missing information", "Please complete all fields.");
      return;
    }

    if (!auth.currentUser) {
      showMessage("Error", "Please log in first.");
      return;
    }

    if (!Number.isInteger(Number(seats)) || Number(seats) < 1) {
      showMessage("Error", "Enter a valid number of seats.");
      return;
    }

    try {
      await addDoc(collection(db, "driverInfo"), {
        userId: auth.currentUser.uid,
        fullName: fullName,
        campus: campus,
        college: college,
        vehicle: vehicle,
        registration: registration,
        seats: Number(seats),
        role: "driver"
      });

      showMessage("Success", "Driver information saved!");

      setFullName("");
      setCampus("");
      setCollege("");
      setVehicle("");
      setRegistration("");
      setSeats("");

    } catch (error) {
      showMessage("Error", error.message);
    }
  };

  return (
    <ScrollView contentContainerStyle={{
      flexGrow: 1,
      justifyContent: "center",
      padding: 20
    }}>
      <Text style={{ fontSize: 22, marginBottom: 20 }}>
        Driver Information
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

      <TextInput
        placeholder="Vehicle Make and Model"
        value={vehicle}
        onChangeText={setVehicle}
        style={{ borderWidth: 1, padding: 10, marginBottom: 10 }}
      />

      <TextInput
        placeholder="Vehicle Registration"
        value={registration}
        onChangeText={setRegistration}
        style={{ borderWidth: 1, padding: 10, marginBottom: 10 }}
      />

      <TextInput
        placeholder="Available Passenger Seats"
        value={seats}
        onChangeText={setSeats}
        keyboardType="numeric"
        style={{ borderWidth: 1, padding: 10, marginBottom: 10 }}
      />

      <Button
        title="Save Driver Information"
        onPress={saveDriver}
      />
    </ScrollView>
  );
}