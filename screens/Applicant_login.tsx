import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../App';

const Applicant_login = () => {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
    return (
    <View>
      <Text>Applicant_login</Text>
      <TouchableOpacity onPress={() => { navigation.navigate('Introduction');}}>Introduction</TouchableOpacity>
    </View>
  )
}

export default Applicant_login