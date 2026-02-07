import React, { memo } from "react";
import { View, Text } from "react-native";
import { AvailabilityStatus } from "../types/product";

interface AvailabilityBadgeProps {
  status: AvailabilityStatus;
  large?: boolean;
}

function AvailabilityBadgeComponent({ status, large = false }: AvailabilityBadgeProps) {
  const getStatusStyles = () => {
    switch (status) {
      case "In Stock":
        return {
          bgColor: "bg-emerald-100",
          textColor: "text-emerald-700",
          dotColor: "bg-emerald-500",
        };
      case "Low Stock":
        return {
          bgColor: "bg-amber-100",
          textColor: "text-amber-700",
          dotColor: "bg-amber-500",
        };
      case "Out of Stock":
        return {
          bgColor: "bg-red-100",
          textColor: "text-red-700",
          dotColor: "bg-red-500",
        };
      default:
        return {
          bgColor: "bg-gray-100",
          textColor: "text-gray-700",
          dotColor: "bg-gray-500",
        };
    }
  };

  const styles = getStatusStyles();
  const textSize = large ? "text-sm" : "text-xs";
  const paddingY = large ? "py-1.5" : "py-1";
  const paddingX = large ? "px-3" : "px-2";
  const dotSize = large ? "w-2 h-2" : "w-1.5 h-1.5";

  return (
    <View
      className={`flex-row items-center self-start rounded-full ${styles.bgColor} ${paddingX} ${paddingY}`}
    >
      <View className={`${dotSize} rounded-full ${styles.dotColor} mr-1.5`} />
      <Text className={`${styles.textColor} ${textSize} font-medium`}>
        {status}
      </Text>
    </View>
  );
}

export const AvailabilityBadge = memo(AvailabilityBadgeComponent);
