import React from "react";

const WhatsAppButton = () => {
  const phoneNumber = "+6588992295"; // replace with your WhatsApp number (without +)
  const message = "Hello! I’d like to know more about your services."; // default message

  return (
    <a
      href={`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50"
    >
      <img
        src="/whatsapp.gif" // place your gif inside public folder (public/whatsapp.gif)
        alt="Chat on WhatsApp"
        className="w-14 h-14 cursor-pointer drop-shadow-lg hover:scale-110 transition-transform"
      />
    </a>
  );
};

export default WhatsAppButton;
