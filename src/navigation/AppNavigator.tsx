import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import FaceUploadScreen from "../screens/FaceUploadScreen";
import LandingPageScreen from "../screens/LandingPageScreen";
import FashionAdvisorScreen from "../screens/FashionAdvisorScreen";


export type RootStackParamList = {
  FaceUpload: undefined;
  LandingPage: undefined;
  FashionAdvisor:undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="LandingPage"
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen name="LandingPage" component={LandingPageScreen} />
        <Stack.Screen name="FashionAdvisor" component={FashionAdvisorScreen} />
        <Stack.Screen name="FaceUpload" component={FaceUploadScreen} />

      </Stack.Navigator>
    </NavigationContainer>
  );
}
