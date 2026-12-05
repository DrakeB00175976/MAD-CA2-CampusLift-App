
import React, { useState, useEffect } from "react";
import { View, Text, ScrollView, Button, Alert, Platform } from "react-native";
import { collection, getDocs, query, where, addDoc } from "firebase/firestore";
import { db, auth } from "./firebase";

export default function FindLiftScreen({ navigation }) {

    const [lifts, setLifts] = useState([]);

    useEffect(() => {
        loadLifts();
    }, []);

    const showMessage = (message) => {
        if (Platform.OS === "web") {
            window.alert(message);
        } else {
            Alert.alert(message);
        }
    };

    const loadLifts = async () => {
        try {
            const q = query(
                collection(db, "lifts"),
                where("status", "==", "available")
            );

            const querySnapshot = await getDocs(q);

            const liftList = querySnapshot.docs.map((doc) => ({
                id: doc.id,
                ...doc.data()
            }));

            setLifts(liftList);

        } catch (error) {
            console.log(error.message);
        }
    };

    const bookLift = async (lift) => {

        if (!auth.currentUser) {
            showMessage("Please log in first.");
            return;
        }

        try {
            await addDoc(collection(db, "bookings"), {
                liftId: lift.id,
                studentId: auth.currentUser.uid,
                studentEmail: auth.currentUser.email,
                driverId: lift.userId,
                departure: lift.departure,
                destination: lift.destination,
                date: lift.date,
                time: lift.time,
                status: "requested"
            });

            showMessage("Lift request submitted successfully!");

        } catch (error) {
            showMessage(error.message);
        }
    };

    return (
        <ScrollView contentContainerStyle={{ padding: 20 }}>

            <Text style={{ fontSize: 24, marginBottom: 20 }}>
                Find a Lift
            </Text>

            <Button title="Refresh Lifts" onPress={loadLifts} />

            {lifts.length === 0 && (
                <Text>No available lifts.</Text>
            )}

            {lifts.map((lift) => (
                <View
                    key={lift.id}
                    style={{
                        borderWidth: 1,
                        padding: 15,
                        marginTop: 15
                    }}
                >
                    <Text>From: {lift.departure}</Text>
                    <Text>To: {lift.destination}</Text>
                    <Text>Date: {lift.date}</Text>
                    <Text>Time: {lift.time}</Text>
                    <Text>Available Seats: {lift.seats}</Text>

                    <Button
                        title="Book Lift"
                        onPress={() => bookLift(lift)}
                        disabled={Number(lift.seats) <= 0}
                    />
                </View>
            ))}

        </ScrollView>
    );
}
