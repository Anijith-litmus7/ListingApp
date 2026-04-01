import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import HomeScreen from '../screens/HomeScreen'
import ProfileScreen from '../screens/ProfileScreen'
import BottomTabs from './BottomTabs'

const Stack = createNativeStackNavigator()

const RootStack = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen name="MainTabs" component={BottomTabs} options={{ headerShown: false }}/>
    </Stack.Navigator>
  );
}

export default RootStack

const styles = StyleSheet.create({})