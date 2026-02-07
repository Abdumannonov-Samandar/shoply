import React, { memo } from "react";
import { View, Text, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";

interface EmptyStateProps {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}

function EmptyStateComponent({
  icon,
  title,
  description,
  actionLabel,
  onAction,
}: EmptyStateProps) {
  return (
    <View className="flex-1 items-center justify-center px-8 py-12">
      <View className="w-24 h-24 rounded-full bg-gray-100 items-center justify-center mb-6">
        <Ionicons name={icon} size={40} color="#9CA3AF" />
      </View>

      <Text className="text-xl font-bold text-gray-900 text-center mb-2">
        {title}
      </Text>

      <Text className="text-gray-500 text-center mb-6 leading-6">
        {description}
      </Text>

      {actionLabel && onAction && (
        <Pressable
          onPress={onAction}
          className="bg-indigo-600 px-6 py-3 rounded-xl active:bg-indigo-700"
        >
          <Text className="text-white font-semibold">{actionLabel}</Text>
        </Pressable>
      )}
    </View>
  );
}

export const EmptyState = memo(EmptyStateComponent);
