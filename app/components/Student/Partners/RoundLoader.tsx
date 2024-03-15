import React from "react";
import { FaSpinner } from "react-icons/fa";

const RoundLoader = () => {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
      className="spin"
    >
      {" "}
      <FaSpinner
        className="loader-icon"
        size={50}
        style={{
          color: "#FFA500",
        }}
      />
    </div>
  );
};

export default RoundLoader;
