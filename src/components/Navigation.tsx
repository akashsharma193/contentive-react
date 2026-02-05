import { useState, useCallback, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";
import Logo from "@/assets/logo_2.png";

const NAV_ITEMS = [
  { label: "Home", id: "home" },
  { label: "About Us", id: "about" },
  { label: "Products", id: "products" },
  { label: "Services", id: "services" },
  { label: "Contact", id: "contact" },
];

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [isScrolled, setIsScrolled] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  const isHomePage = location.pathname === "/";

  const scrollToSection = useCallback(
    (sectionId) => {
      setActiveSection(sectionId);

      if (!isHomePage) {
        navigate(`/#${sectionId}`);
        return;
      }

      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }

      setIsMenuOpen(false);
    },
    [isHomePage, navigate],
  );

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!isHomePage) return;

    const hash = location.hash.replace("#", "");
    if (!hash) return;

    const element = document.getElementById(hash);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setActiveSection(hash);
    }
  }, [location, isHomePage]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isActive = (id) => activeSection === id;

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? "bg-background/80 backdrop-blur-lg" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 py-3 sm:py-4">
        <div className="flex items-center justify-between">
          <Link to="/" onClick={() => setActiveSection("home")}>
            <img
              src={Logo}
              alt="Contentive Logo"
              className="w-[6.5rem] sm:w-[7rem] xl:w-[7.2rem] h-auto object-contain"
            />
          </Link>

          <div className="hidden lg:flex items-center space-x-4">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`uppercase font-bold text-[0.9rem] px-3 py-1 rounded-md transition-colors ${
                  isActive(item.id)
                    ? "text-secondary"
                    : "text-foreground hover:text-primary"
                }`}
              >
                {item.label}
              </button>
            ))}

            <Link
              to="/privacy-policy"
              className={`uppercase font-bold text-[0.9rem] transition-colors ${
                location.pathname === "/privacy-policy"
                  ? "text-secondary"
                  : "text-foreground hover:text-primary"
              }`}
            >
              Privacy Policy
            </Link>
          </div>

          <div className="lg:hidden">
            <button
              onClick={() => setIsMenuOpen((prev) => !prev)}
              className="p-2 text-foreground"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="lg:hidden bg-white">
            <div className="px-2 py-3 space-y-1">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`block w-full px-3 py-2 text-left uppercase font-bold text-sm transition-colors ${
                    isActive(item.id)
                      ? "text-secondary"
                      : "text-foreground hover:text-primary"
                  }`}
                >
                  {item.label}
                </button>
              ))}

              <Link
                to="/privacy-policy"
                onClick={() => setIsMenuOpen(false)}
                className={`block w-full px-3 py-2 text-left uppercase font-bold text-sm transition-colors ${
                  location.pathname === "/privacy-policy"
                    ? "text-secondary"
                    : "text-foreground hover:text-primary"
                }`}
              >
                Privacy Policy
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
