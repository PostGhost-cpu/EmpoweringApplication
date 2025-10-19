import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Applicant_login from './screens/Applicant_login';
import Applicant_introduction from './screens/Applicant_introduction';
import Course_summary from './screens/Course_summary';
import Quote from './screens/Quote';

export type RootStackParamList = {
  Login: undefined;
  Introduction: undefined;
  Courses: undefined;
  Quote: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen name="Login" component={Applicant_login} />
        <Stack.Screen name="Introduction" component={Applicant_introduction} />
        <Stack.Screen name="Courses" component={Course_summary} />
        <Stack.Screen name="Quote" component={Quote} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

