import { useEffect } from 'react';

export function useNavbarScroll(navbarRef) {
  useEffect(() => {
    const navbar = navbarRef?.current;
    if (!navbar) return;
    const handler = () => {
      navbar.classList.toggle('solid', window.scrollY > 40);
    };
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, [navbarRef]);
}
