import { Image, ScrollView, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { images } from '@/constants/images'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import { LinearGradient } from 'expo-linear-gradient';
import { icons } from '@/constants/icons';
import { Save, LogOut } from 'lucide-react-native';
const profile = () => {
  return (
    <SafeAreaProvider className='flex-1'>
      <LinearGradient
        colors={['#0a0f2d', '#1a237e', '#303f9f']}
        style={StyleSheet.absoluteFillObject}
        
      ></LinearGradient>
      <View className='flex-1'>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            minHeight: '100%',
            paddingBottom: 10,
          }}
          className='flex-1 px-5 space-y-6'
        >
          <Image
            source={icons.logo}
            className='w-12 h-10 mt-20 mb-5 mx-auto'
          ></Image>

          <View
            className='flex flex-col space-y-6 justify-center items-center min-h-[50vh]'
          >
            <LogOut size={64} color='#0af700'></LogOut>
            <Text className='font-bold text-gray-400 mt-20 text-3xl'>
              Consider creating an account.
            </Text>
          </View>
        </ScrollView>
      </View>
    </SafeAreaProvider>
  )
}

export default profile

const styles = StyleSheet.create({})