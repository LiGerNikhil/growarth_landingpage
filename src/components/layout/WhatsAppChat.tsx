import { MessageCircle } from 'lucide-react';

export default function WhatsAppChat() {
  const phoneNumber = "+919267976023"; // Replace with your actual WhatsApp number
  const message = "Hi! I'm interested in your loan services. Can you help me?";
  
  const whatsappUrl = `https://wa.me/${phoneNumber.replace(/[^\d]/g, '')}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 left-6 z-50 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110 group"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle className="w-6 h-6 sm:w-7 sm:h-7" />
      
      {/* Tooltip */}
      <div className="absolute bottom-full left-0 mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
        <div className="bg-gray-800 text-white text-xs sm:text-sm py-2 px-3 rounded-lg whitespace-nowrap">
          Chat with us on WhatsApp
          <div className="absolute top-full left-4 w-0 h-0 border-l-4 border-l-transparent border-r-4 border-r-transparent border-t-4 border-t-gray-800"></div>
        </div>
      </div>

      {/* Pulse Animation */}
      <div className="absolute inset-0 bg-green-400 rounded-full animate-ping opacity-75"></div>
      <div className="absolute inset-0 bg-green-500 rounded-full animate-pulse opacity-25"></div>
    </a>
  );
}
