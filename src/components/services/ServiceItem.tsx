import { CheckCircle } from 'lucide-react';

interface ServiceItemProps {
  id: string;
  title: string;
  highlightWord: string;
  image: string;
  description: string;
  features: string[];
  reversed: boolean;
}

export default function ServiceItem({
  id,
  title,
  highlightWord,
  image,
  description,
  features,
  reversed,
}: ServiceItemProps) {
  // Split title to highlight the last word(s)
  const titleParts = title.split(highlightWord);

  return (
    <div
      id={id}
      className={`grid lg:grid-cols-2 gap-10 items-center py-12 ${
        reversed ? '' : ''
      }`}
    >
      {/* Image */}
      <div className={`${reversed ? 'lg:order-2' : ''}`}>
        <div className="rounded-2xl overflow-hidden shadow-lg">
          <img
            src={image}
            alt={title}
            className="w-full h-64 md:h-80 object-cover"
            loading="lazy"
            width={800}
            height={600}
          />
        </div>
      </div>

      {/* Content */}
      <div className={`${reversed ? 'lg:order-1' : ''}`}>
        <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-4">
          {titleParts[0]}
          <span className="text-primary">{highlightWord}</span>
          {titleParts[1] || ''}
        </h2>
        <p className="text-muted-foreground mb-6 leading-relaxed">
          {description}
        </p>
        <ul className="space-y-3">
          {features.map((feature) => (
            <li key={feature} className="flex items-start gap-3">
              <CheckCircle className="h-5 w-5 text-gold mt-0.5 shrink-0" />
              <span className="text-foreground text-sm">{feature}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
