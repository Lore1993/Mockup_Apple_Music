import NavBarDesktop from './NavBar-Desktop';
import NavbarMobile from './NavBar-mobile';
import { useIsMobile } from '../hooks/useIsMobile';

export default function NavBarSelect({ children }) {
  const isMobile = useIsMobile();

  return isMobile ? (
    <>
      <NavbarMobile />
      <main style={{ flex: 1, padding: "1rem", overflowY: "auto" }}>
        {children}
      </main>
    </>
  ) : (
    <NavBarDesktop>{children}</NavBarDesktop>
  );
}