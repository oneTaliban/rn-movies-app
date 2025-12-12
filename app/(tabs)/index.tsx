import '../globals.css'

import { ActivityIndicator, FlatList, Image, ScrollView, Text, View } from "react-native";
import { useRouter } from 'expo-router';


import { Home, Save, Search, User, User2} from 'lucide-react-native'
import { images } from '@/constants/images';
import { icons } from '@/constants/icons';

import SearchBar from '@/components/SearchBar';
import useFetch from '@/services/useFetch';
import { fetchMovies } from '@/services/api';
import MoviesCard from '@/components/MoviesCard';
import { getTrendingMovies } from '@/services/appwrite';
import TrendingCard from '@/components/TrendingCard';


export default function Index() {
  const router = useRouter();
  const {
    data: trendingMovies,
    loading: trendingLoading,
    error: trendingError,
  } = useFetch(() => getTrendingMovies());

  const { 
    data: movies,
    loading: moviesLoading,
    error: moviesError,
   } = useFetch(() => fetchMovies({ query: ''}))

  return (
    <View
      className='flex-1 bg-primary'
    >
      <Image source={images.bg} className='absolute w-full z-0'></Image>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          minHeight: '100%',
          paddingBottom: 10,
        }}
        className='flex-1 px-5'
      >
        <Image source={icons.logo} className='w-12 h-10 mt-20 mb-5 mx-auto'></Image>

        {moviesLoading || trendingLoading
          ? (
            <ActivityIndicator
              size='large'
              color='0000ff'
              className='mt-10 self-center'
            ></ActivityIndicator>
          )
          : moviesError || trendingError
          ? (
            <Text className='text-red-500 px-5 my-3'>Error: {moviesError?.message || trendingError?.message}</Text>
          )
          : (
            <View className='flex-1 mt-5'>
              <SearchBar
                onPress={() => {router.push('/search')}}
                placeholder="Search for a movie..."
              ></SearchBar>


              <>
                {/* to change to trending movies */}
                {trendingMovies && (
                  <>
                    <View className='mt-10'>
                      <Text className='font-bold text-lg text-gray-400 mb-3'>
                        Trending Movies
                      </Text>
                    </View>

                    <FlatList
                      horizontal
                      showsHorizontalScrollIndicator={false}
                      ItemSeparatorComponent={() => (
                        <View className='w-4'/> 
                      )}
                      className='mb-4 mt-3'
                      data={movies}
                      renderItem={({item, index}) => (
                        <TrendingCard movie={item} index={index}></TrendingCard>
                      )}
                      keyExtractor={(item) => item.movie_id.toString()}
                    ></FlatList>
                  </>
                  )}

                <Text className='text-lg text-white font-bold mt-5 mb-3'>Latest Movies</Text>

                <FlatList
                  data={movies}
                  renderItem={({item}) => (
                    <MoviesCard
                      {...item}
                    ></MoviesCard>
                  )}
                  keyExtractor={(item) => item.toString()}
                  numColumns={3}
                  columnWrapperStyle={{
                    justifyContent: 'flex-start',
                    gap: 20,
                    paddingRight: 5,
                    marginBottom: 10,
                  }}
                  className='mt-2 pb-32'
                  scrollEnabled={false}
                ></FlatList>
              </>
            </View>
          )
        }

      </ScrollView>
    </View>
  );
}
