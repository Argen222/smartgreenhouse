import { Clock, Instagram, Mail, MapPin, MessageCircle, Phone, Send, type LucideIcon } from "lucide-react";
import { contacts, phoneLink, whatsappLink } from "@/app/data/contacts";

const { phones, whatsapp, telegram, instagram, email, address, hours } = contacts;

interface ContactCard {
  icon: LucideIcon;
  label: string;
  value: string;
  href?: string;
}

const allCards: ContactCard[] = [
  ...phones.map((phone) => ({
    icon: Phone,
    label: "Телефон",
    value: phone,
    href: phoneLink(phone),
  })),
  { icon: MessageCircle, label: "WhatsApp", value: whatsapp, href: whatsappLink(whatsapp) },
  { icon: Send, label: "Telegram", value: telegram && `@${telegram}`, href: `https://t.me/${telegram}` },
  {
    icon: Instagram,
    label: "Instagram",
    value: instagram && `@${instagram}`,
    href: `https://www.instagram.com/${instagram}`,
  },
  { icon: Mail, label: "Почта", value: email, href: `mailto:${email}` },
  { icon: MapPin, label: "Адрес", value: address },
  { icon: Clock, label: "Время работы", value: hours },
];

const cards = allCards.filter((card) => card.value);

export function Contacts() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl mb-2 text-gray-900">Контакты</h1>
        <p className="text-gray-600">Ответим на вопросы о деталях и строительстве теплиц</p>
      </div>

      {cards.length === 0 && (
        <p className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6 text-gray-600">
          Контакты скоро появятся.
        </p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {cards.map(({ icon: Icon, label, value, href }) => {
          const content = (
            <>
              <div className="bg-green-100 p-3 rounded-lg">
                <Icon className="h-5 w-5 text-green-600" />
              </div>
              <div className="min-w-0">
                <div className="text-sm text-gray-600">{label}</div>
                <div className="text-lg text-gray-900 break-words">{value}</div>
              </div>
            </>
          );
          const className =
            "flex items-center gap-4 bg-white rounded-lg border border-gray-200 p-4 sm:p-6";

          return href ? (
            <a
              key={value}
              href={href}
              {...(href.startsWith("https:") && { target: "_blank", rel: "noreferrer" })}
              className={`${className} hover:border-green-400 hover:shadow-lg transition-all`}
            >
              {content}
            </a>
          ) : (
            <div key={value} className={className}>
              {content}
            </div>
          );
        })}
      </div>
    </div>
  );
}
