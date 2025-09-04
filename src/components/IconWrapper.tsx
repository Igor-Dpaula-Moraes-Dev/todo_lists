import React from "react";
import { IconWrapperProps } from "@/types/iconWrapperProps";

export const IconWapper = ({ IconComponent, ...props }: IconWrapperProps) => {
  if (!IconComponent) {
    return null;
  }
  return <IconComponent {...props} />;
};
