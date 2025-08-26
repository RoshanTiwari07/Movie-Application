import { Link } from "expo-router";
import { Text, Image, TouchableOpacity, View } from "react-native";

import { icons } from "@/constants/icons";

/**
 * Movie card component that displays movie information in a compact format
 */
const MovieCard = ({
id,
poster_path,
title,
vote_average,
release_date,
}: Movie) => {
  // Fix the route to use 'movies' (plural) instead of 'movie'
return (
    <Link href={`/movies/${id}`} asChild>
    <TouchableOpacity className="w-[30%]">
        {/* Movie Poster */}
        <Image
            source={{
            uri: poster_path
                ? `https://image.tmdb.org/t/p/w500${poster_path}`
                : "https://placehold.co/600x400/1a1a1a/FFFFFF.png",
        }}
        className="w-full h-52 rounded-lg"
        resizeMode="cover"
        />

        {/* Movie Title */}
        <Text 
            className="text-sm font-bold text-white mt-2" 
            numberOfLines={1}
        >
        {title}
        </Text>

        {/* Rating Section */}
        <View className="flex-row items-center justify-start gap-x-1">
            <Image 
            source={icons.star} 
            className="size-4" 
            />
            <Text className="text-xs text-white font-bold uppercase">
            {Math.round(vote_average / 2)}
            </Text>
        </View>

        {/* Additional Details */}
        <View className="flex-row items-center justify-between">
            <Text className="text-xs text-light-300 font-medium mt-1">
            {release_date?.split("-")[0]}
            </Text>
            <Text className="text-xs font-medium text-light-300 uppercase">
            Movie
            </Text>
        </View>
    </TouchableOpacity>
    </Link>
  );
};

export default MovieCard;