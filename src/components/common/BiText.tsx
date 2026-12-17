import React from 'react';
import { useApp } from '../../context/AppContext';
import { getBiText } from '../../i18n/translations';
import type { BilingualText } from '../../types/dsa';

interface BiTextProps {
  text: BilingualText;
  className?: string;
  as?: 'span' | 'p' | 'div';
  showFallbackBadge?: boolean;
}

export const BiText: React.FC<BiTextProps> = ({
  text,
  className = '',
  as: Tag = 'span',
  showFallbackBadge = false,
}) => {
  const { language } = useApp();
  const { value, isFallback } = getBiText(text, language);

  return (
    <Tag className={className}>
      {value}
      {isFallback && showFallbackBadge && (
        <span
          title="Currently available in English"
          className="ml-1.5 inline-flex items-center rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-medium text-amber-800 dark:bg-amber-900/40 dark:text-amber-300"
        >
          EN
        </span>
      )}
    </Tag>
  );
};
