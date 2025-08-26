import { Text, View, Image, ScrollView, ActivityIndicator, FlatList } from "react-native";
import { images } from '../../constants/images';
import logo from '@/assets/icons/logo.png';
import { icons } from "@/constants/icons";
import Searchbar from "@/components/searchbar";
import { useRouter } from "expo-router";
import usefetch from "@/services/usefetch";
import { fetchMovies } from "@/services/api";
import Moviecard from '../../components/moviecard';

export default function Index() {
  const router = useRouter();

  const {data : Movies , 
    loading : Moviesloading , 
    error : MoviesError} = usefetch(() => fetchMovies({ 
    query : ''
  }))

  return (
    <View
      className="flex-1 bg-black"
    >
      <Image source={images.bg} className="absolute w-full z-0"/>
      <ScrollView className="flex-1 px-5"
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{minHeight: '100%', paddingBottom: 10}}
      >
        <Image source={icons.logo} className="w-12  h-10 mt-20 mb-5 mx-auto"/>
        
        {Moviesloading ? (
              <ActivityIndicator size='large' color='#0000ff' className="mt-10 self-center" />
      ) : MoviesError ? (
              <Text>Error : {MoviesError?.message}</Text>
      ) : (
          <View className="flex-1 mt-5">
            <Searchbar 
              onPress = {() => router.push('/search')}
              placeholder = "Search For Movies"
            />
              <>
                <Text className="text-lg text-white font-bold mt-5 mb-3">Latest Movies</Text>
              </>
              
              <FlatList
                data={Movies}
                renderItem={({ item }) => <Moviecard {...item} />}
                keyExtractor={(item) => item.id.toString()}
                numColumns={3}
                columnWrapperStyle={{
                  justifyContent: "flex-start",
                  gap: 14,
                  paddingRight: 5,
                  marginBottom: 10,
                }}
                className="mt-2 pb-32"
                scrollEnabled={false}
              />

        </View>

        )}

      </ScrollView>
    </View>
  );
}
