import React, { useState, useEffect } from "react";
import { View, Text, ScrollView, Button } from "react-native";
import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "./firebase";

export default function FindLiftScreen({ navigation }) {

    const [lifts, setLifts] = useState([]);

    useEffect(() => {
        loadLifts();
    }, []);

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
                </View>
            ))}

        </ScrollView>
    );
}