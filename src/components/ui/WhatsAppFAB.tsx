"use client";

import { MessageCircle } from "lucide-react";
import content from "@/data/content.json";

export default function WhatsAppFAB() {
  const phoneNumber = content.contact.phones[0].replace(/[^0-9]/g, ""); // Remove non-numeric
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=Hi, I would like to book an appointment at 32 Lives.`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-fab"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle size={28} />
      <style jsx>{`
        .whatsapp-fab {
          position: fixed;
          bottom: 2rem;
          right: 2rem;
          width: 60px;
          height: 60px;
          background-color: #25d366;
          color: white;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 14px rgba(37, 211, 102, 0.4);
          z-index: 50;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .whatsapp-fab:hover {
          transform: translateY(-5px) scale(1.05);
          box-shadow: 0 6px 20px rgba(37, 211, 102, 0.6);
        }
        @media (max-width: 768px) {
          .whatsapp-fab {
            bottom: 1.5rem;
            right: 1.5rem;
            width: 50px;
            height: 50px;
          }
        }
      `}</style>
    </a>
  );
}
