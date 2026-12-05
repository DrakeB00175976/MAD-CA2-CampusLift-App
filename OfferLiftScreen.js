import React, { useState } from "react";
import { View, Text, TextInput, Button, ScrollView } from "react-native";

export default function OfferLiftScreen({ navigation }) {
  const [departure, setDeparture] = useState("");
  const [destination, setDestination] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [seats, setSeats] = useState("");

  return (
    <ScrollView contentContainerStyle={{
      flexGrow: 1,
      justifyContent: "center",
      padding: 20
    }}>

      <Text style={{ fontSize: 24, marginBottom: 20 }}>
        Offer a Lift
      </Text>

      <TextInput
        placeholder="Departure Location"
        value={departure}
        onChangeText={setDeparture}
        style={{ borderWidth: 1, padding: 10, marginBottom: 10 }}
      />

      <TextInput
        placeholder="Destination Campus"
        value={destination}
        onChangeText={setDestination}
        style={{ borderWidth: 1, padding: 10, marginBottom: 10 }}
      />

      <TextInput
        placeholder="Travel Date (DD/MM/YYYY)"
        value={date}
        onChangeText={setDate}
        style={{ borderWidth: 1, padding: 10, marginBottom: 10 }}
      />

      <TextInput
        placeholder="Departure Time (HH:MM)"
        value={time}
        onChangeText={setTime}
        style={{ borderWidth: 1, padding: 10, marginBottom: 10 }}
      />

      <TextInput
        placeholder="Available Passenger Seats"
        value={seats}
        onChangeText={setSeats}
        keyboardType="numeric"
        style={{ borderWidth: 1, padding: 10, marginBottom: 10 }}
      />

      <Button title="Publish Lift" />

    </ScrollView>
  );
}