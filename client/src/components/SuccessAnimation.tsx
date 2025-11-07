import { CheckCircle, Star } from 'lucide-react';
import { useEffect, useState } from 'react';

interface SuccessAnimationProps {
  show: boolean;
  onComplete: () => void;
}

export default function SuccessAnimation({ show, onComplete }: SuccessAnimationProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (show) {
      setIsVisible(true);
      const timer = setTimeout(() => {
        setIsVisible(false);
        onComplete();
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [show, onComplete]);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none">
      <div className="animate-bounce">
        <div className="relative">
          <CheckCircle className="h-24 w-24 text-green-500 animate-scale-in" />
          <Star className="absolute -top-2 -right-2 h-8 w-8 text-yellow-400 animate-spin-slow" />
          <Star className="absolute -bottom-2 -left-2 h-6 w-6 text-yellow-400 animate-spin-slow animation-delay-200" />
        </div>
      </div>
    </div>
  );
}
