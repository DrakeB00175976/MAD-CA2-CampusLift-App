import React from "react";
import { View, Text, Button } from "react-native";

export default function RoleScreen({ navigation }) {
  return (
    <View style={{ flex: 1, justifyContent: "center", padding: 20 }}>

      <Text style={{ fontSize: 24, marginBottom: 20 }}>
        Select Your Role
      </Text>

      <Button
        title="Student Passenger"
        onPress={() => navigation.navigate("Info")}
      />

      <View style={{ height: 20 }} />

      <Button
        title="Student Driver"
        onPress={() => navigation.navigate("Driver")}
      />

    </View>
  );
}