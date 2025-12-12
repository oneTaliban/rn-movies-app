import { Image, ScrollView, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Save } from 'lucide-react-native'
import { images } from '@/constants/images'
import { icons } from '@/constants/icons'

const saved = () => {
  return (
    <View className='flex-1 bg-primary'>
      <Image
        source={images.bg}
        className='absolute w-full z-0'
      ></Image>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          minHeight: '100%',
          paddingBottom: 10,
        }}
        className='flex-1 px-5'
      >
        <Image
          source={icons.logo}
          className='w-12 h-10 mt-20 mb-5 mx-auto'
        ></Image>

        <View  className='flex flex-col justify-center items-center min-h-[50vh] space-y-7 px-5'>
          <Save size={64} color='#0af700'></Save>
          <Text className='font-semibold text-gray-400 text-xl mt-20'>
            Rate, like movies for them to appear in your saved and 
            suggested list.
          </Text>
        </View>
      </ScrollView>
    </View>
  )
}

export default saved

const styles = StyleSheet.create({})