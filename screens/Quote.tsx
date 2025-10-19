import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../App';

const Quote = () => {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
    return (
    <View>
      <Text>Quote</Text>
      <TouchableOpacity onPress={() => { navigation.navigate('Login');}}>Back</TouchableOpacity>
    </View>
  )
}

export default Quote