import { createNativeStackNavigator } from "@react-navigation/native-stack";
import LoginScreen from "../screens/LoginScreen";
import RegistrationScreen from "../screens/RegistrationScreen";
import HomeScreen from "../screens/HomeScreen";
import ProfileScreen from "../screens/ProfileScreen";
import FoodListScreen from "../screens/FoodListScreen"; 

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="Login"
      screenOptions={{
        headerStyle: {
          backgroundColor: "#FF9800",
        },
        headerTintColor: "#fff",
        headerTitleStyle: {
          fontWeight: "bold",
        },
      }}
    >
      <Stack.Screen
        name="Login"
        component={LoginScreen}
        options={{ title: "Customer Login" }}
      />

      <Stack.Screen
        name="Register"
        component={RegistrationScreen}
        options={{ title: "Customer Registration" }}
      />

      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{ title: "Home" }}
      />

      <Stack.Screen
        name="Profile"
        component={ProfileScreen}
        options={{ title: "My Profile" }}
      />

      
      <Stack.Screen
        name="FoodList"
        component={FoodListScreen}
        options={{ title: "Food Menu" }}
      />

    </Stack.Navigator>
  );
}