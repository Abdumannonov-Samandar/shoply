import React, { memo } from "react";
import { View, Text, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";

interface ErrorStateProps {
  message?: string;
  onRetry?: () => void;
}

function ErrorStateComponent({
  message = "Something went wrong",
  onRetry,
}: ErrorStateProps) {
  return (
    <View className="flex-1 items-center justify-center px-8 py-12">
      <View className="w-24 h-24 rounded-full bg-red-100 items-center justify-center mb-6">
        <Ionicons name="alert-circle-outline" size={40} color="#EF4444" />
      </View>

      <Text className="text-xl font-bold text-gray-900 text-center mb-2">
        Oops!
      </Text>

      <Text className="text-gray-500 text-center mb-6 leading-6">
        {message}
      </Text>

      {onRetry && (
        <Pressable
          onPress={onRetry}
          className="flex-row items-center bg-indigo-600 px-6 py-3 rounded-xl active:bg-indigo-700"
        >
          <Ionicons name="refresh" size={18} color="#FFFFFF" />
          <Text className="text-white font-semibold ml-2">Try Again</Text>
        </Pressable>
      )}
    </View>
  );
}

export const ErrorState = memo(ErrorStateComponent);
