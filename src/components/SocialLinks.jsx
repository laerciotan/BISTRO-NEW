import { Instagram, Mail } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

export const SocialLinks = ({ variant = "default", size = "md" }) => {
  const socialLinks = [
    {
      name: "Instagram",
      url: "https://www.instagram.com/bistro.oficial/",
      icon: Instagram,
      color: "from-pink-500 to-purple-600",
      hoverColor: "hover:from-pink-600 hover:to-purple-700",
      textColor: "text-pink-400"
    },
    {
      name: "WhatsApp",
      url: "https://wa.me/5581999999999",
      icon: FaWhatsapp,
      color: "from-green-500 to-green-600",
      hoverColor: "hover:from-green-600 hover:to-green-700",
      textColor: "text-green-400"
    },
    {
      name: "E-mail",
      url: "mailto:gerenciabistrorestaurante@gmail.com",
      icon: Mail,
      color: "from-amber-500 to-orange-600",
      hoverColor: "hover:from-amber-600 hover:to-orange-700",
      textColor: "text-amber-400"
    }
  ];

  const sizeClasses = {
    sm: "h-4 w-4",
    md: "h-5 w-5",
    lg: "h-6 w-6"
  };

  const paddingClasses = {
    sm: "p-2",
    md: "p-3",
    lg: "p-4"
  };

  if (variant === "floating") {
    return (
      <div className="fixed right-6 top-1/2 transform -translate-y-1/2 z-40 space-y-3">
        {socialLinks.map((social) => {
          const Icon = social.icon;
          return (
            <a
              key={social.name}
              href={social.url}
              target={social.name !== "E-mail" ? "_blank" : undefined}
              rel={social.name !== "E-mail" ? "noopener noreferrer" : undefined}
              className={`block bg-gradient-to-r ${social.color} ${social.hoverColor} ${paddingClasses[size]} rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 group`}
              title={social.name}
            >
              <Icon className={`${sizeClasses[size]} text-white`} style={{backgroundColor: 'transparent'}} />
            </a>
          );
        })}
      </div>
    );
  }

  return (
    <div className="flex items-center space-x-4">
      {socialLinks.map((social) => {
        const Icon = social.icon;
        return (
          <a
            key={social.name}
            href={social.url}
            target={social.name !== "E-mail" ? "_blank" : undefined}
            rel={social.name !== "E-mail" ? "noopener noreferrer" : undefined}
            className={`bg-gradient-to-r ${social.color} ${social.hoverColor} ${paddingClasses[size]} rounded-lg shadow-md hover:shadow-lg transition-all duration-300 hover:scale-110 group`}
            title={social.name}
          >
            <Icon className={`${sizeClasses[size]} text-white`} style={{backgroundColor: 'transparent'}} />
          </a>
        );
      })}
    </div>
  );
};