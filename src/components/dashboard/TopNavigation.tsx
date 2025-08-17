import React from 'react';

interface TopNavigationProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
  onOpenVideoModal?: () => void;
}

export const TopNavigation: React.FC<TopNavigationProps> = ({ 
  activeSection, 
  setActiveSection,
  onOpenVideoModal 
}) => {
  const sections = [
    { id: 'overview', label: 'Нэр томьёо' },
    { id: 'iso-standard', label: 'ISO Стандарт' },
    { id: 'action-plan', label: 'Action Plan' },
    { id: 'recommendations', label: 'Зөвлөмж', onClick: onOpenVideoModal },
    { id: 'gap-analysis', label: 'Gap Analysis' },
    { id: 'functional-audit', label: 'Functional Audit' }
  ];

  return (
    <div className="flex space-x-1 bg-gray-50 p-1 rounded-lg">
      {sections.map((section) => (
        <button
          key={section.id}
          onClick={() => {
            if (section.onClick) {
              section.onClick();
            } else {
              setActiveSection(section.id);
            }
          }}
          className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
            activeSection === section.id
              ? 'bg-blue-600 text-white shadow-md'
              : 'text-gray-600 hover:text-gray-900 hover:bg-white'
          }`}
        >
          {section.label}
        </button>
      ))}
    </div>
  );
};