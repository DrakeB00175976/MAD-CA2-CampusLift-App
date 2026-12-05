import React, { useState, useEffect } from "react";
import {
    View, Text, TextInput, Button, Alert,
    Platform, ScrollView, Switch
} from "react-native";
import {
    collection,
    addDoc,
    getDocs,
    query,
    where
} from "firebase/firestore";
import { db, auth } from "./firebase";

export default function DriverScreen({ navigation }) {
    const [fullName, setFullName] = useState("");
    const [campus, setCampus] = useState("");
    const [college, setCollege] = useState("");
    const [vehicle, setVehicle] = useState("");
    const [registration, setRegistration] = useState("");
    const [seats, setSeats] = useState("");
    const [licenceType, setLicenceType] = useState("");
    const [licenceCategory, setLicenceCategory] = useState("");
    const [licenceExpiry, setLicenceExpiry] = useState("");
    const [insurance, setInsurance] = useState(false);
    const [nct, setNct] = useState(false);
    const [declaration, setDeclaration] = useState(false);
    const [registered, setRegistered] = useState(false);
    useEffect(() => {
        checkRegistration();
    }, []);

    const checkRegistration = async () => {
        if (!auth.currentUser) {
            return;
        }

        try {
            const q = query(
                collection(db, "driverInfo"),
                where("userId", "==", auth.currentUser.uid)
            );

            const querySnapshot = await getDocs(q);

            if (!querySnapshot.empty) {
                setRegistered(true);
            }

        } catch (error) {
            console.log(error.message);
        }
    };

    const showMessage = (title, message) => {
        if (Platform.OS === "web") {
            window.alert(`${title}: ${message}`);
        } else {
            Alert.alert(title, message);
        }
    };

    const saveDriver = async () => {
        if (!fullName || !campus || !college ||
            !vehicle || !registration || !seats ||
            !licenceType || !licenceCategory || !licenceExpiry) {
            showMessage("Missing information", "Please complete all fields.");
            return;
        }

        if (!auth.currentUser) {
            showMessage("Error", "Please log in first.");
            return;
        }

        if (licenceType.toLowerCase().trim() !== "full") {
            showMessage("Error", "A full driving licence is required.");
            return;
        }

        if (!insurance || !nct || !declaration) {
            showMessage("Error", "Please confirm all driver safety requirements.");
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
                licenceType: licenceType,
                licenceCategory: licenceCategory,
                licenceExpiry: licenceExpiry,
                insurance: insurance,
                nct: nct,
                declaration: declaration,
                role: "driver"
            });

            showMessage("Success", "Driver information saved!");

            setRegistered(true);

            setFullName("");
            setCampus("");
            setCollege("");
            setVehicle("");
            setRegistration("");
            setSeats("");
            setLicenceType("");
            setLicenceCategory("");
            setLicenceExpiry("");
            setInsurance(false);
            setNct(false);
            setDeclaration(false);

        } catch (error) {
            showMessage("Error", error.message);
        }
    };
    if (registered) {
        return (
            <View style={{
                flex: 1,
                justifyContent: "center",
                padding: 20
            }}>
                <Text style={{ fontSize: 24, marginBottom: 20 }}>
                    Welcome Driver
                </Text>

                <Button
                    title="Offer a Lift"
                    onPress={() => navigation.navigate("OfferLift")}
                />
                <Button
                    title="View Bookings"
                    onPress={() => navigation.navigate("ViewBookings")}
                />
            </View>
        );
    }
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

            <Text style={{ fontSize: 20, marginBottom: 10 }}>
                Vehicle Information
            </Text>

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

            <Text style={{ fontSize: 20, marginBottom: 10 }}>
                Driving Licence Information
            </Text>

            <TextInput
                placeholder="Licence Type (Full or Learner)"
                value={licenceType}
                onChangeText={setLicenceType}
                style={{ borderWidth: 1, padding: 10, marginBottom: 10 }}
            />

            <TextInput
                placeholder="Licence Category (e.g. B)"
                value={licenceCategory}
                onChangeText={setLicenceCategory}
                style={{ borderWidth: 1, padding: 10, marginBottom: 10 }}
            />

            <TextInput
                placeholder="Licence Expiry (DD/MM/YYYY)"
                value={licenceExpiry}
                onChangeText={setLicenceExpiry}
                style={{ borderWidth: 1, padding: 10, marginBottom: 10 }}
            />

            <Text style={{ fontSize: 20, marginBottom: 10 }}>
                Driver Safety Requirements
            </Text>

            <Text>I have valid insurance covering this use.</Text>
            <Switch
                value={insurance}
                onValueChange={setInsurance}
            />

            <Text>My vehicle has a valid NCT or is exempt.</Text>
            <Switch
                value={nct}
                onValueChange={setNct}
            />

            <Text>
                I confirm that the information provided is correct
                and that I am legally permitted to drive.
            </Text>
            <Switch
                value={declaration}
                onValueChange={setDeclaration}
            />

            <Button
                title="Save Driver Information"
                onPress={saveDriver}
            />



        </ScrollView>
    );
}