import { MessageCircle } from "lucide-react";

const WhatsAppButton = () => {
  const handleWhatsAppClick = () => {
    const phoneNumber = "5541920048634"; // Formato internacional sem símbolos
    const message = "Olá! Tenho uma dúvida sobre o curso de Mega Hair.";
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <button
        onClick={handleWhatsAppClick}
        className="bg-green-500 hover:bg-green-600 text-white rounded-full p-4 shadow-lg transition-all duration-300 hover:scale-110 flex items-center gap-3 group"
        aria-label="Contato WhatsApp"
      >
        <MessageCircle size={24} />
        <span className="hidden group-hover:block whitespace-nowrap text-sm font-medium">
          Tem alguma dúvida? Entre em contato!
        </span>
      </button>
    </div>
  );
};

export default WhatsAppButton;