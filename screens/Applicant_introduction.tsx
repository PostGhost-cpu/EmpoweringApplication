import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../App';

const Applicant_introduction = () => {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
    return (
    <View>
      <Text>Applicant_introduction</Text>
      <TouchableOpacity onPress={() => { navigation.navigate('Courses');}}>Course Options</TouchableOpacity>
    </View>
  )
}

export default Applicant_introduction