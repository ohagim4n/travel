import { ArrowRight, Landmark, Mountain, Trees, Waves } from 'lucide-react';
import type { DestinationCategory, TravelExperience } from '../types/travel';
import './ExperienceCard.css';

interface ExperienceCardProps {
  experience: TravelExperience;
  onExploreCategory: (category: DestinationCategory) => void;
}

const EXPERIENCE_ICONS = {
  waves: Waves,
  mountain: Mountain,
  landmark: Landmark,
  trees: Trees,
};

export function ExperienceCard({ experience, onExploreCategory }: ExperienceCardProps) {
  const IconComponent = EXPERIENCE_ICONS[experience.iconName];

  return (
    <article className="experience-card">
      <div className="experience-card__media">
        <img
          src={experience.image}
          alt={experience.title}
          className="experience-card__img"
          loading="lazy"
        />
      </div>

      <div className="experience-card__body">
        <div className="experience-card__top">
          <span className="experience-card__icon" aria-hidden="true">
            <IconComponent size={18} strokeWidth={1.6} />
          </span>
          <span className="eyebrow">{experience.subtitle}</span>
        </div>

        <h3 className="experience-card__title heading-editorial">{experience.title}</h3>
        <p className="experience-card__desc">{experience.description}</p>

        <button
          type="button"
          className="experience-card__link"
          onClick={() => onExploreCategory(experience.category)}
        >
          <span>Filter {experience.category}</span>
          <ArrowRight size={14} strokeWidth={1.7} aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
