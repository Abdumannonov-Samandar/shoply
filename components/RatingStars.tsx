import React, { memo } from "react";
import { View, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";

interface RatingStarsProps {
  rating: number;
  size?: number;
  showLabel?: boolean;
}

function RatingStarsComponent({ rating, size = 16, showLabel = false }: RatingStarsProps) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating - fullStars >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

  return (
    <View className="flex-row items-center">
      {/* Full Stars */}
      {Array.from({ length: fullStars }).map((_, index) => (
        <Ionicons
          key={`full-${index}`}
          name="star"
          size={size}
          color="#FBBF24"
        />
      ))}

      {/* Half Star */}
      {hasHalfStar && (
        <Ionicons name="star-half" size={size} color="#FBBF24" />
      )}

      {/* Empty Stars */}
      {Array.from({ length: emptyStars }).map((_, index) => (
        <Ionicons
          key={`empty-${index}`}
          name="star-outline"
          size={size}
          color="#D1D5DB"
        />
      ))}

      {showLabel && (
        <Text className="ml-2 text-gray-600 text-sm font-medium">
          {rating.toFixed(1)}
        </Text>
      )}
    </View>
  );
}

export const RatingStars = memo(RatingStarsComponent);
