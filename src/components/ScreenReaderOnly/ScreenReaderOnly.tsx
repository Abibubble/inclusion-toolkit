import type { ReactNode } from 'react';

interface ScreenReaderOnlyProps {
  children: ReactNode;
}

export function ScreenReaderOnly({ children }: ScreenReaderOnlyProps) {
  return <span className="screenReaderOnly">{children}</span>;
}
