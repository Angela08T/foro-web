import { useThemeStore } from '../store/themeStore';

export const ThemeText = ({ children, variant = 'primary', className = '' }) => {
  const { isDarkMode } = useThemeStore();

  const variants = {
    primary: isDarkMode ? 'text-[#E0ECDE]' : 'text-[#1a2f3a]',
    secondary: isDarkMode ? 'text-[#CDE0C9]' : 'text-[#2C6975]',
    tertiary: isDarkMode ? 'text-[#CDE0C9]/70' : 'text-[#2C6975]/80',
    accent: isDarkMode ? 'text-[#68B2A0]' : 'text-[#2C6975]',
    muted: isDarkMode ? 'text-[#CDE0C9]/50' : 'text-[#2C6975]/60',
  };

  return <span className={`${variants[variant]} ${className}`}>{children}</span>;
};
