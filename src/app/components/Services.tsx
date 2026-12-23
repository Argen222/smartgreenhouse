import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { contacts, whatsappLink } from "@/app/data/contacts";
import { services } from "@/app/data/services";

const actionClass =
  "inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-green-600 px-5 py-3 text-white hover:bg-green-700 transition-colors";

export function Services() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl mb-2 text-gray-900">Услуги</h1>
        <p className="text-gray-600">Продаём детали и строим теплицы</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {services.map(({ id, icon: Icon, title, description, items, action, message }) => (
          <section
            key={id}
            className="flex flex-col bg-white rounded-lg border border-gray-200 p-4 sm:p-6"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-green-100 p-3 rounded-lg">
                <Icon className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <h2 className="text-xl text-gray-900">{title}</h2>
                <p className="text-sm text-gray-600">{description}</p>
              </div>
            </div>

            <ul className="flex-1 space-y-4 mb-6">
              {items.map(({ icon: ItemIcon, title: itemTitle, text }, index) => (
                <li key={itemTitle} className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-green-50 text-green-700">
                    {ItemIcon ? <ItemIcon className="h-4 w-4" /> : index + 1}
                  </span>
                  <div>
                    <div className="font-medium text-gray-900">{itemTitle}</div>
                    <div className="text-sm text-gray-600">{text}</div>
                  </div>
                </li>
              ))}
            </ul>

            <div>
              {contacts.whatsapp ? (
                <a
                  href={whatsappLink(contacts.whatsapp, message)}
                  target="_blank"
                  rel="noreferrer"
                  className={actionClass}
                >
                  {action}
                  <ArrowRight className="h-4 w-4" />
                </a>
              ) : (
                <Link to="/contacts" className={actionClass}>
                  {action}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              )}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
