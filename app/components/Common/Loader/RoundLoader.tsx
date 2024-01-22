import React from "react";
import { FaSpinner } from "react-icons/fa";

type RoundLoaderProps = {
  size?: number;
  spin?: boolean;
};
const RoundLoader = ({ size = 50, spin = true }: RoundLoaderProps) => {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {" "}
      <FaSpinner
        data-spin={spin}
        className="loader-icon"
        size={size}
        style={{
          color: "#FFA500",
        }}
      />
    </div>
  );
};

export default RoundLoader;
