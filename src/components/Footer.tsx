import { Link } from "react-router-dom";
import { Mail, MapPin, Twitter, Linkedin, ExternalLink, Facebook } from "lucide-react";
import { useRef, useState, useEffect } from "react";
import siteLogo from "@/assets/brand/iitd-logo.png";
import { SEARCH_API_BASE_URL } from "@/lib/api/endpoints";
import {
  BROAD_THEME_CLUSTERS,
  broadThemeClusterColor,
  atlasThemePath,
} from "@/components/atlas/atlasClusters";
import LegalLinks from "@/components/LegalLinks";

const Footer = () => {
  const footerRef = useRef<HTMLElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const [dataUpdated, setDataUpdated] = useState("6 Dec 2026");

  useEffect(() => {
    let cancelled = false;
    fetch(`${SEARCH_API_BASE_URL}/data-status`, { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((body: { updatedAt?: string } | null) => {
        const raw = body?.updatedAt;
        if (!raw || cancelled) return;
        const when = new Date(raw);
        if (Number.isNaN(when.getTime())) return;
        setDataUpdated(new Intl.DateTimeFormat("en-GB", {
          day: "numeric",
          month: "short",
          year: "numeric",
          timeZone: "Asia/Kolkata",
        }).format(when));
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = footer.getBoundingClientRect();
      setMousePosition({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
    };

    const handleMouseEnter = () => setIsHovering(true);
    const handleMouseLeave = () => setIsHovering(false);

    footer.addEventListener('mousemove', handleMouseMove);
    footer.addEventListener('mouseenter', handleMouseEnter);
    footer.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      footer.removeEventListener('mousemove', handleMouseMove);
      footer.removeEventListener('mouseenter', handleMouseEnter);
      footer.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <footer 
      ref={footerRef}
      className="relative bg-gradient-to-b from-muted/30 via-card to-background dark:from-slate-900 dark:via-slate-900/95 dark:to-slate-950 border-t border-border/50 mt-20 overflow-hidden"
    >
      
      <div
        className="pointer-events-none absolute transition-opacity duration-300"
        style={{
          left: mousePosition.x - 200,
          top: mousePosition.y - 200,
          width: 400,
          height: 400,
          background: `radial-gradient(circle, hsl(222 78% 48% / 0.12) 0%, hsl(178 70% 45% / 0.06) 40%, transparent 70%)`,
          borderRadius: '50%',
          opacity: isHovering ? 1 : 0,
          filter: 'blur(40px)',
        }}
      />
      
      
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
      
      <div className="container mx-auto px-4 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center space-x-3 mb-6 group w-fit">
              {!logoError ? (
                <img
                  src={siteLogo}
                  alt="Research Ambit"
                  className="logo-img"
                  onError={() => setLogoError(true)}
                />
              ) : (
                <div className="logo-fallback" aria-hidden>
                  RA
                </div>
              )}
              <div>
                <span className="font-bold text-lg text-foreground">Research Ambit</span>
                <p className="text-xs text-muted-foreground">IIT Delhi</p>
              </div>
            </Link>
            <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
              Central research repository connecting departments, labs, and innovative projects at IIT Delhi.
            </p>
            
            <div className="flex items-center space-x-3">
              <a 
                href="https://x.com/iitdelhi" 
                className="w-9 h-9 rounded-full bg-muted/80 dark:bg-slate-800 hover:bg-primary/10 hover:text-primary flex items-center justify-center transition-all duration-300 hover:scale-110 text-muted-foreground hover:shadow-lg"
                aria-label="Twitter"
              >
                <Twitter className="h-4 w-4" />
              </a>
              <a 
                href="https://www.linkedin.com/school/iitdelhi/" 
                className="w-9 h-9 rounded-full bg-muted/80 dark:bg-slate-800 hover:bg-primary/10 hover:text-primary flex items-center justify-center transition-all duration-300 hover:scale-110 text-muted-foreground hover:shadow-lg"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a 
                href="https://www.facebook.com/IITDelhi/" 
                className="w-9 h-9 rounded-full bg-muted/80 dark:bg-slate-800 hover:bg-primary/10 hover:text-primary flex items-center justify-center transition-all duration-300 hover:scale-110 text-muted-foreground hover:shadow-lg"
                aria-label="Facebook"
              >
                <Facebook className="h-4 w-4" />
              </a>
            </div>
          </div>

          
          <div>
            <h3 className="font-semibold mb-6 text-sm uppercase tracking-wider text-foreground">Quick Links</h3>
            <ul className="space-y-3 text-sm">
              {[
                { to: "/explore", label: "Explore Research" },
                { to: "/research-areas", label: "Research Areas" },
                { to: "/directory", label: "Directory" },
                { to: "/iitd-verse", label: "IITD Verse" },
                { to: "/magazines", label: "Magazines" },
                { to: "/contributors", label: "Contributors" },
              ].map((link) => (
                <li key={link.to}>
                  <Link 
                    to={link.to} 
                    className="group flex items-center text-muted-foreground hover:text-primary transition-all duration-300"
                  >
                    <span className="w-0 group-hover:w-2 h-px bg-primary mr-0 group-hover:mr-2 transition-all duration-300" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          
          <div>
            <h3 className="font-semibold mb-6 text-sm uppercase tracking-wider text-foreground">Research Areas</h3>
            <ul className="space-y-3 text-sm">
              {BROAD_THEME_CLUSTERS.map((area) => (
                <li key={area}>
                  <Link
                    to={atlasThemePath(area)}
                    className="group flex items-start text-muted-foreground hover:text-primary transition-all duration-300"
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full mr-3 mt-1.5 flex-shrink-0 transition-transform duration-300 group-hover:scale-125"
                      style={{ background: broadThemeClusterColor(area) }}
                    />
                    <span>{area}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          
          <div>
            <h3 className="font-semibold mb-6 text-sm uppercase tracking-wider text-foreground">Contact</h3>
            <ul className="space-y-4 text-sm">
              <li className="group">
                <a 
                  href="https://maps.google.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-start space-x-3 text-muted-foreground hover:text-foreground transition-colors duration-300"
                >
                  <div className="w-8 h-8 rounded-lg bg-primary/10 dark:bg-primary/20 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 dark:group-hover:bg-primary/30 transition-colors">
                    <MapPin className="h-4 w-4 text-primary" />
                  </div>
                  <span className="pt-1">IIT Delhi, Hauz Khas,<br />New Delhi - 110016</span>
                </a>
              </li>
              <li className="group">
                <a 
                  href="mailto:iitdambit@iitd.ac.in"
                  className="flex items-center space-x-3 text-muted-foreground hover:text-foreground transition-colors duration-300"
                >
                  <div className="w-8 h-8 rounded-lg bg-accent/10 dark:bg-accent/20 flex items-center justify-center flex-shrink-0 group-hover:bg-accent/20 dark:group-hover:bg-accent/30 transition-colors">
                    <Mail className="h-4 w-4 text-accent" />
                  </div>
                  <span>iitdambit@iitd.ac.in</span>
                </a>
              </li>
              {/*<li className="group">
                <a 
                  href="tel:+911126591234"
                  className="flex items-center space-x-3 text-muted-foreground hover:text-foreground transition-colors duration-300"
                >
                  <div className="w-8 h-8 rounded-lg bg-primary/10 dark:bg-primary/20 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 dark:group-hover:bg-primary/30 transition-colors">
                    <Phone className="h-4 w-4 text-primary" />
                  </div>
                  <span>+91-011-2659-7135</span>
                </a>
              </li>*/}
            </ul>
          </div>
        </div>

        
        <div className="border-t border-border/30 dark:border-slate-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-center md:text-left">
              <p className="text-sm text-muted-foreground">
                © {new Date().getFullYear()} <span className="text-foreground font-medium">Research Ambit</span>, IIT Delhi. All rights reserved.
              </p>
              <p className="text-xs text-muted-foreground/80 mt-1">
                Data last updated {dataUpdated}
              </p>
            </div>
            <div className="flex items-center space-x-6 text-sm text-muted-foreground">
              <LegalLinks />
              <a 
                href="https://iitd.ac.in" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-1 hover:text-primary transition-colors duration-300"
              >
                IIT Delhi <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>
      </div>
      
      
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-primary/5 dark:from-primary/10 to-transparent pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-gradient-to-tl from-accent/5 dark:from-accent/10 to-transparent pointer-events-none" />
    </footer>
  );
};

export default Footer;
