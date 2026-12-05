
// RegisterScreen.js
import React, { useState } from "react";
import { View, TextInput, Button, Alert, Platform } from "react-native";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "./firebase";

export default function RegisterScreen({ navigation }) {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const showMessage = (message) => {
        if (Platform.OS === "web") {
            window.alert(message);
        } else {
            Alert.alert(message);
        }
    };

    const register = () =>
        createUserWithEmailAndPassword(auth, email.trim(), password)
            .then(() => {
                showMessage("Account created successfully!");
                navigation.navigate("Login");
            })
            .catch((e) => showMessage(e.message));

    return (
        <View style={{ flex: 1, justifyContent: "center", padding: 20 }}>

            <TextInput
                placeholder="Email"
                onChangeText={setEmail}
                autoCapitalize="none"
                keyboardType="email-address"
                style={{ margin: 5, borderWidth: 1, padding: 8 }}
            />

            <TextInput
                placeholder="Password"
                secureTextEntry
                onChangeText={setPassword}
                style={{ margin: 5, borderWidth: 1, padding: 8 }}
            />

            <Button title="Register" onPress={register} />

            <Button
                title="Go to Login"
                onPress={() => navigation.navigate("Login")}
            />

        </View>
    );
}
