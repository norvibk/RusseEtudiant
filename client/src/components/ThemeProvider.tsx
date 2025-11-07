import { useEffect } from 'react';

export default function ThemeProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Force le mode sombre
    document.documentElement.classList.add('dark');
  }, []);

  return <>{children}</>;
}
