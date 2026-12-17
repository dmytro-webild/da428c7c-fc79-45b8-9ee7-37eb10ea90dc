import { Outlet } from "react-router-dom";
import NavbarMenuPill from "@/components/navbars/NavbarMenuPill";
import FooterWordmarkLanding from "@/components/sections/footer/FooterWordmarkLanding";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="filled" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarMenuPill
          brand="VELIXA"
          navItems={[
            {
              name: "Services",
              href: "/#services"
            },
            {
              name: "Work",
              href: "/#gallery"
            },
            {
              name: "Pricing",
              href: "/#pricing"
            },
            {
              name: "Process",
              href: "/#process"
            },
            {
              name: "Contact",
              href: "/#contact"
            }
          ]}
          contact={{
            text: "hello@velixa.com",
            href: "mailto:hello@velixa.com"
          }}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="filled" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer" className="relative z-[45]">
        <FooterWordmarkLanding
          brand="VELIXA"
          links={[
            {
              text: "Services",
              href: "/#services"
            },
            {
              text: "Pricing",
              href: "/#pricing"
            },
            {
              text: "Process",
              href: "/#process"
            },
            {
              text: "Contact",
              href: "/#contact"
            },
            {
              text: "Terms of Service",
              href: "/terms"
            },
            {
              text: "Privacy Policy",
              href: "/privacy"
            },
            {
              text: "Refund Policy",
              href: "/refund"
            },
            {
              text: "Cancellation Policy",
              href: "/cancellation"
            }
          ]}
          tagline="High-performance web design and managed hosting for growing small businesses."
          copyright="© 2026 ODEH LTD (Company No. 16244138). All rights reserved."
        />
      </footer>
    </div>
  );
}
