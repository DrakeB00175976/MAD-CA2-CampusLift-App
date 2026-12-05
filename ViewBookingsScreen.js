
import React, { useState, useEffect } from "react";
import { View, Text, ScrollView, Button, Linking } from "react-native";
import { collection, getDocs, query, where } from "firebase/firestore";
import { db, auth } from "./firebase";

export default function ViewBookingsScreen({ navigation }) {

    const [bookings, setBookings] = useState([]);

    useEffect(() => {
        loadBookings();
    }, []);

    const loadBookings = async () => {
        try {
            if (!auth.currentUser) {
                return;
            }

            const q = query(
                collection(db, "bookings"),
                where("driverId", "==", auth.currentUser.uid)
            );

            const querySnapshot = await getDocs(q);

            const bookingList = querySnapshot.docs.map((doc) => ({
                id: doc.id,
                ...doc.data()
            }));

            setBookings(bookingList);

        } catch (error) {
            console.log(error.message);
        }
    };

    return (
        <ScrollView contentContainerStyle={{ padding: 20 }}>

            <Text style={{ fontSize: 24, marginBottom: 20 }}>
                My Bookings
            </Text>

            <Button
                title="Refresh Bookings"
                onPress={loadBookings}
            />

            {bookings.length === 0 && (
                <Text>No bookings received.</Text>
            )}

            {bookings.map((booking) => (
                <View
                    key={booking.id}
                    style={{
                        borderWidth: 1,
                        padding: 15,
                        marginTop: 15
                    }}
                >
                    <Text>Student: {booking.studentEmail || booking.studentId}</Text>
                    <Text>From: {booking.departure}</Text>
                    <Text>To: {booking.destination}</Text>
                    <Text>Date: {booking.date}</Text>
                    <Text>Time: {booking.time}</Text>
                    <Text>Status: {booking.status}</Text>

                    {booking.studentEmail && (
                        <Button
                            title="Contact Student"
                            onPress={() =>
                                Linking.openURL(`mailto:${booking.studentEmail}`)
                            }
                        />
                    )}

                </View>
            ))}

        </ScrollView>
    );
}
