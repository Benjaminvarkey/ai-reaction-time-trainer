import { Switch } from '@headlessui/react';
import { SunIcon, MoonIcon } from '@heroicons/react/24/outline';
import { motion } from 'framer-motion';

interface ThemeToggleProps {
  theme: 'light' | 'dark';
  onChange: (theme: 'light' | 'dark') => void;
}

const ThemeToggle: React.FC<ThemeToggleProps> = ({ theme, onChange }) => {
  const isDark = theme === 'dark';

  return (
    <div className="fixed top-4 right-4 flex items-center gap-2">
      <SunIcon className="w-5 h-5" />
      <Switch
        checked={isDark}
        onChange={() => onChange(isDark ? 'light' : 'dark')}
        className={`${
          isDark ? 'bg-indigo-600' : 'bg-gray-200'
        } relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2`}
      >
        <motion.span
          layout
          className={`${
            isDark ? 'translate-x-6' : 'translate-x-1'
          } inline-block h-4 w-4 transform rounded-full bg-white transition-transform`}
        />
      </Switch>
      <MoonIcon className="w-5 h-5" />
    </div>
  );
};

export default ThemeToggle;