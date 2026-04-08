// components/ui/Skeleton.tsx
import React from "react";

interface Props {
  className?: string;
}

const Skeleton: React.FC<Props> = ({ className = "" }) => {
  return <div className={`bg-gray-300 animate-pulse ${className}`} />;
};

export default Skeleton;