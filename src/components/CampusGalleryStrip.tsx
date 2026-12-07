import React from 'react';
import { AcademicImage } from './AcademicImage';
import { CampusMediaId, selectCampusGallery } from '../lib/media';

interface CampusGalleryStripProps {
  kicker?: string;
  heading?: string;
  description?: string;
  itemIds?: CampusMediaId[];
  background?: 'white' | 'tint';
  compact?: boolean;
  priority?: boolean;
}

export const CampusGalleryStrip: React.FC<CampusGalleryStripProps> = ({
  kicker = 'Campus, Classroom & Training Environment',
  heading = 'Indian-Standard Classrooms, Study Rooms & Practical Training',
  description,
  itemIds = ['college-campus', 'student-classroom', 'study-room', 'technical-training'],
  background = 'tint',
  compact = false,
  priority = true,
}) => {
  const items = selectCampusGallery(itemIds);
  const gridColsClass =
    items.length === 2
      ? 'grid-cols-1 sm:grid-cols-2'
      : items.length === 3
        ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
        : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4';

  const bgClass =
    background === 'white'
      ? 'bg-white border-t border-b border-slate-200'
      : 'bg-[#F8F9FB] border-t border-b border-slate-200';

  return (
    <section
      data-testid="campus-gallery-strip"
      className={`${compact ? 'py-8' : 'py-11'} ${bgClass}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="mb-5">
          <p className="text-xs font-semibold tracking-wider text-[#8F6A24] uppercase">
            {kicker}
          </p>
          <h2 className="font-serif text-xl sm:text-2xl font-semibold text-[#0B2241] mt-1">
            {heading}
          </h2>
          {description && (
            <p className="text-xs sm:text-sm text-slate-600 mt-1.5 max-w-2xl leading-relaxed">
              {description}
            </p>
          )}
        </div>

        <div className={`grid ${gridColsClass} gap-4`}>
          {items.map((item) => (
            <figure
              key={item.id}
              data-testid={`campus-photo-${item.id}`}
              className="bg-white border border-slate-200 rounded-md overflow-hidden"
            >
              <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                <AcademicImage
                  src={item.src}
                  alt={item.alt}
                  caption={item.title}
                  priority={priority}
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="p-3">
                <div className="text-[11px] font-medium text-[#8F6A24] tracking-wide">
                  {item.levelLabel}
                </div>
                <div className="font-serif text-sm font-semibold text-[#0B2241] mt-0.5 leading-snug">
                  {item.title}
                </div>
                <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">{item.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};
