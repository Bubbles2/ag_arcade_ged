import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from '../screens/LoginScreen';
import DashboardScreen from '../screens/DashboardScreen';
import ContactsListScreen from '../screens/ContactsListScreen';
import ContactEditScreen from '../screens/ContactEditScreen';
import ResultScreen from '../screens/ResultsScreen';
import SearchScreen from '../screens/SearchScreen';
import ViewerScreen from '../screens/ViewerScreen';
import DocumentDetailsCard from "../screens/DocumentDetailsCard";

import MainTabNavigator from './MainTabNavigator';

const Stack = createNativeStackNavigator();

const AppNavigator = () => (
    <NavigationContainer>
        <Stack.Navigator initialRouteName="login">
            <Stack.Screen name="login" component={LoginScreen} options={{ headerShown: false }} />
            <Stack.Screen name="dashboard" component={MainTabNavigator} options={{ headerShown: false }} />
            <Stack.Screen name="contactsList" component={ContactsListScreen} options={{ headerShown: false }} />
            <Stack.Screen name="contactEdit" component={ContactEditScreen} options={{ headerShown: false }} />
            <Stack.Screen name="result" component={ResultScreen} />
            <Stack.Screen name="search" component={SearchScreen} />
            <Stack.Screen name="viewer" component={ViewerScreen} />
            <Stack.Screen name="DocumentDetails" component={DocumentDetailsCard} />
        </Stack.Navigator>
    </NavigationContainer>
);

export default AppNavigator;
