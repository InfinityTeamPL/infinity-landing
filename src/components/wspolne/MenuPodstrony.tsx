'use client';

// To samo menu co na stronie głównej. Osobny plik, żeby GSAP i treść menu
// doładowały się dopiero po pokazaniu podstrony (patrz PasekMarki).
import StaggeredMenu from '@/components/StaggeredMenu';
import { MENU, SOCIAL } from '@/components/strona-glowna/tresc';
import s from './wspolne.module.css';

// Na stronie głównej linki to kotwice (#uslugi), z podstron muszą tam wrócić
const POZYCJE = MENU.map((p) => (p.link.startsWith('#') ? { ...p, link: `/${p.link}` } : p));

export default function MenuPodstrony() {
  return (
    <div className={s.menuPodstrony}>
      <StaggeredMenu
        isFixed
        position="right"
        items={POZYCJE}
        socialItems={SOCIAL}
        displaySocials
        displayItemNumbering
        menuButtonColor="#f7f1ea"
        openMenuButtonColor="#f7f1ea"
        changeMenuColorOnOpen
        colors={['#140500', '#fd2601', '#f37e1c']}
        logoUrl="/logo-menu.webp"
        accentColor="#f37e1c"
      />
    </div>
  );
}
