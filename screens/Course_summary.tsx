import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../App';

const Course_summary = () => {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
    return (
    <View>
      <Text>Course_summary</Text>
      <TouchableOpacity onPress={() => { navigation.navigate('Quote');}}>Quote</TouchableOpacity>
    </View>
  )
}

export default Course_summary