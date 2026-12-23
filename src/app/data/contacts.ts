/**
 * Контакты для страниц «Контакты» и «Услуги».
 * Пустые поля на сайте не показываются.
 */
export const contacts = {
  phone: "", // в международном формате: "+996 555 123 456"
  whatsapp: "", // номер в международном формате
  telegram: "", // имя без @
  instagram: "", // имя без @
  email: "",
  address: "",
  hours: "", // например: "Пн-Сб, 9:00-18:00"
};

const digits = (value: string) => value.replace(/\D/g, "");

export const phoneLink = (phone: string) => `tel:+${digits(phone)}`;

export const whatsappLink = (phone: string, message?: string) =>
  `https://wa.me/${digits(phone)}${message ? `?text=${encodeURIComponent(message)}` : ""}`;
