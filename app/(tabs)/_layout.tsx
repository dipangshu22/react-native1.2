import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { TouchableOpacity } from 'react-native';

const _layout = () => {
  return (
   <Tabs
      screenOptions={{
        headerShown: true,
        headerStyle: { backgroundColor: '#4c79a9ff' },
    headerTintColor: '#fff',
        tabBarActiveTintColor: '#c6c6ecff',
        tabBarInactiveTintColor: 'gray',
        tabBarStyle: {
          backgroundColor: '#054a61ff',
          height: 150,
          borderTopWidth: 10,
          borderTopColor: '#c1bef3ff',
          
        },
        tabBarLabelStyle: {
          fontSize: 13,
          fontWeight: '600',
        },
        
      }}
    >
         <Tabs.Screen 
        name="index" 
        options={{ 
          title: 'Home',
           headerRight: () => (
            <TouchableOpacity style={{ marginRight: 15 }}>
              <Ionicons name="notifications-outline" size={25} color="#fff" />
            </TouchableOpacity>
          ),
          
          tabBarIcon: ({ color, size }) => <Ionicons name="home-outline" size={size} color={color} /> 
        }} 
      />
     
      <Tabs.Screen 
        name="Profile" 
        options={{ 
          title: 'Profile',
          tabBarIcon: ({ color, size }) => <Ionicons name="person-outline" size={size} color={color} /> 
        }} 
      />
      <Tabs.Screen 
        name="Search" 
        options={{ 
          title: 'Search',
          tabBarIcon: ({ color, size }) => <Ionicons name="search-outline" size={size} color={color} /> 
        }} 
      />
    </Tabs>
  )
}

export default _layout

const styles = StyleSheet.create({})