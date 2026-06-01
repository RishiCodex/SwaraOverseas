import { CheckCircle } from 'lucide-react';

interface ExamInfo {
  name: string;
  colorClass: string;
}

interface LanguageProgramInfo {
  name: string;
  flagCode: string;
}

interface ServiceItemProps {
  id: string;
  title: string;
  highlightWord: string;
  image: string;
  description: string;
  features: string[];
  reversed: boolean;
  exams?: ExamInfo[];
  languages?: LanguageProgramInfo[];
}

export default function ServiceItem({
  id,
  title,
  highlightWord,
  image,
  description,
  features,
  reversed,
  exams,
  languages,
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
        <ul className="space-y-3 mb-6">
          {features.map((feature) => (
            <li key={feature} className="flex items-start gap-3">
              <CheckCircle className="h-5 w-5 text-gold mt-0.5 shrink-0" />
              <span className="text-foreground text-sm">{feature}</span>
            </li>
          ))}
        </ul>

        {/* Exams List */}
        {exams && exams.length > 0 && (
          <div className="mt-8 pt-6 border-t border-border">
            <h4 className="font-semibold text-foreground mb-4">Exams We Prepare For</h4>
            <div className="flex flex-wrap gap-3">
              {exams.map((exam) => (
                <div
                  key={exam.name}
                  className={`border px-4 py-2 rounded-xl font-bold text-sm bg-white shadow-sm flex items-center justify-center min-w-[70px] ${exam.colorClass}`}
                >
                  {exam.name}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Languages List */}
        {languages && languages.length > 0 && (
          <div className="mt-8 pt-6 border-t border-border">
            <h4 className="font-semibold text-foreground mb-4">Language Programs We Offer</h4>
            <div className="flex flex-wrap gap-4">
              {languages.map((lang) => (
                <div
                  key={lang.name}
                  className="border border-border/80 px-4 py-2.5 rounded-xl font-semibold text-foreground bg-white shadow-sm flex items-center gap-3"
                >
                  <img
                    src={`https://flagcdn.com/w40/${lang.flagCode}.png`}
                    alt={`${lang.name} flag`}
                    className="w-8 h-8 rounded-full object-cover shadow-sm ring-1 ring-black/10 shrink-0"
                    loading="lazy"
                  />
                  <span className="text-sm font-bold text-slate-800">{lang.name}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
