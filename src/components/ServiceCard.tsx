import BookButton from "@/components/BookButton";
import { type Service, formatPrice } from "@/data/business";

interface ServiceCardProps {
  service: Service;
  variant?: "default" | "compact";
}

export default function ServiceCard({ service, variant = "default" }: ServiceCardProps) {
  if (variant === "compact") {
    return (
      <div className="flex items-center justify-between py-4 border-b border-brand-gold/20 last:border-0 group">
        <div className="flex-1">
          <h3 className="font-playfair text-lg font-semibold text-ink group-hover:text-brand-purple transition-colors">
            {service.name}
          </h3>
          <p className="text-sm text-gray-500 mt-0.5">{service.duration}</p>
        </div>
        <div className="flex items-center gap-4 ml-4">
          <span className="font-semibold text-brand-purple whitespace-nowrap">
            {formatPrice(service)}
          </span>
          <BookButton label="Book" size="sm" />
        </div>
      </div>
    );
  }

  return (
    <article className="card flex flex-col">
      {/* Category badge */}
      <div className="bg-brand-purple px-4 py-3 flex items-center justify-between">
        <span className="text-xs font-semibold text-brand-gold/80 uppercase tracking-wider">
          {service.category}
        </span>
        {service.featured && (
          <span className="text-xs bg-brand-gold text-brand-purple-dark font-bold px-2 py-0.5 rounded-full">
            Popular
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-1">
        <h3 className="font-playfair text-xl font-bold text-brand-purple leading-tight">
          {service.name}
        </h3>

        <p className="text-gray-600 text-sm mt-3 leading-relaxed flex-1">
          {service.description}
        </p>

        {/* Meta row */}
        <div className="mt-5 flex items-center justify-between text-sm border-t border-gray-100 pt-4">
          <div className="flex items-center gap-1.5 text-gray-500">
            <svg className="w-4 h-4 text-brand-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>{service.duration}</span>
          </div>
          <span className="text-xl font-bold text-brand-purple">
            {formatPrice(service)}
          </span>
        </div>

        {/* CTA */}
        <div className="mt-4">
          <BookButton
            label="Book This Style"
            size="md"
            className="w-full justify-center"
          />
        </div>
      </div>
    </article>
  );
}
