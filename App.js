
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import LoginScreen from './LoginScreen';
import RegisterScreen from './RegisterScreen';
import InfoScreen from './InforScreen';
import RoleScreen from "./RoleScreen";
import DriverScreen from "./DriverScreen";
import OfferLiftScreen from "./OfferLiftScreen";
import FindLiftScreen from "./FindLiftScreen";
import ViewBookingsScreen from "./ViewBookingsScreen";
const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="auto" />

      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen name="Role" component={RoleScreen} />
        <Stack.Screen
  name="OfferLift"
  component={OfferLiftScreen}
/>
        <Stack.Screen
          name="Login"
          component={LoginScreen}
        />

        <Stack.Screen
          name="Register"
          component={RegisterScreen}
        />

        <Stack.Screen
          name="Info"
          component={InfoScreen}
        />

        <Stack.Screen
          name="Driver"
          component={DriverScreen}
        />

        <Stack.Screen
          name="FindLift"
          component={FindLiftScreen}
        />

        <Stack.Screen
          name="ViewBookings"
          component={ViewBookingsScreen}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
