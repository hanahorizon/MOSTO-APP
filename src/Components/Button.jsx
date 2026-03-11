import React from "react";

const Button = ({ text }) => {
  return (
    <button className="bg-blue-600 text-white px-8 py-2 rounded-full hover:shadow-xl hover:bg-white hover:text-blue-600 transition duration-300">
      {text}
    </button>
  );
};

export default Button;
