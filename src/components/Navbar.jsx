import { useState, useEffect } from "react";
import { NavLink, Link } from "react-router-dom";
import { Menu, X, Phone, Sun, Moon } from "lucide-react";
import { navLinks, companyContact } from "../data/navLinks";
import WhatsappForm from "./WhatsappForm";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [theme, setTheme] = useState(
    () => localStorage.getItem("rcc-theme") || "dark"
  );

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("rcc-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <>
      <header
        className="sticky top-0 z-50 border-b-2 shadow-lg transition-colors duration-300"
        style={{
          backgroundColor: "var(--nav-bg)",
          color: "var(--nav-text)",
          borderColor: "var(--nav-border)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-24">
            {/* Logo + Image Style Text */}
            <Link to="/" className="flex items-center gap-3 shrink-0 group">
              <img
                src="/logo.png"
                alt="Royal Cine Chairs Logo"
                className="h-14 w-14 sm:h-16 sm:w-16 object-contain"
              />
              <div className="flex flex-col leading-none">
                <span className="font-display italic font-extrabold text-2xl sm:text-3xl tracking-tight">
                  <span>Royal Cine </span>
                  <span className="text-brand-red">Chairs</span>
                </span>
                <div className="flex items-center gap-2 mt-1.5">
                  <span className="h-[1px] w-4 sm:w-6 bg-current opacity-50" />
                  <span className="text-[9px] sm:text-[10px] font-medium uppercase tracking-[0.22em] opacity-90">
                    Cinema &amp; Auditorium Chairs
                  </span>
                  <span className="h-[1px] w-4 sm:w-6 bg-current opacity-50" />
                </div>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  className={({ isActive }) =>
                    `text-sm font-medium tracking-wide transition-colors ${
                      isActive
                        ? "text-brand-gold border-b-2 border-brand-gold pb-1"
                        : "opacity-85 hover:text-brand-red hover:opacity-100"
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
            </nav>

            {/* Right Controls: Theme Toggle + CTA */}
            <div className="hidden lg:flex items-center gap-3">
              <button
                onClick={toggleTheme}
                title={
                  theme === "dark"
                    ? "Switch to Light Mode"
                    : "Switch to Dark Mode"
                }
                className="p-2.5 rounded-md border border-brand-gold/50 hover:bg-brand-gold/15 transition-colors cursor-pointer"
                aria-label="Toggle Theme"
              >
                {theme === "dark" ? (
                  <Sun size={18} className="text-brand-gold" />
                ) : (
                  <Moon size={18} className="text-brand-navy" />
                )}
              </button>

              <button
                type="button"
                onClick={() => setIsQuoteOpen(true)}
                className="flex items-center gap-2 bg-brand-red hover:bg-brand-red-dark text-white text-sm font-semibold px-5 py-2.5 rounded-md border-b-2 border-brand-gold transition-colors cursor-pointer"
              >
                <Phone size={16} />
                <span>Get a Quote</span>
              </button>
            </div>

            {/* Mobile & Tablet Controls */}
            <div className="flex lg:hidden items-center gap-2">
              {/* Call button: ONLY mobile (< 640px), hidden on tablet & desktop */}
              <a
                href={`tel:+91${companyContact.phonePrimary}`}
                aria-label={`Call ${companyContact.phonePrimary}`}
                title={`Call ${companyContact.phonePrimary}`}
                className="sm:hidden inline-flex items-center justify-center p-2 rounded-md bg-brand-red hover:bg-brand-red-dark text-white border border-brand-gold/70 transition-colors"
              >
                <Phone size={19} />
              </a>

              <button
                onClick={toggleTheme}
                className="p-2 rounded-md border border-brand-gold/50 cursor-pointer"
                aria-label="Toggle Theme"
              >
                {theme === "dark" ? (
                  <Sun size={20} className="text-brand-gold" />
                ) : (
                  <Moon size={20} className="text-brand-navy" />
                )}
              </button>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 hover:text-brand-red transition-colors cursor-pointer"
                aria-label="Toggle Menu"
              >
                {isOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Drawer */}
        {isOpen && (
          <div
            className="lg:hidden border-t border-brand-gold/30 px-4 pt-3 pb-5 space-y-2"
            style={{ backgroundColor: "var(--site-surface)" }}
          >
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `block px-3 py-2.5 rounded-md text-sm font-medium ${
                    isActive
                      ? "bg-brand-red text-white"
                      : "hover:bg-brand-gold/15 hover:text-brand-red"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
            <button
              type="button"
              onClick={() => {
                setIsOpen(false);
                setIsQuoteOpen(true);
              }}
              className="flex items-center justify-center gap-2 w-full mt-3 bg-brand-red hover:bg-brand-red-dark text-white text-sm font-semibold px-4 py-2.5 rounded-md border-b-2 border-brand-gold cursor-pointer"
            >
              <Phone size={16} />
              <span>Get a Quote ({companyContact.phonePrimary})</span>
            </button>
          </div>
        )}
      </header>

      <WhatsappForm
        isOpen={isQuoteOpen}
        onClose={() => setIsQuoteOpen(false)}
      />
    </>
  );
};

export default Navbar;




// import { useState, useEffect } from "react";
// import { NavLink, Link } from "react-router-dom";
// import { Menu, X, Phone, Sun, Moon } from "lucide-react";
// import { navLinks, companyContact } from "../data/navLinks";

// const Navbar = () => {
//   const [isOpen, setIsOpen] = useState(false);
//   // Default: "dark" (jo aapka current theme hai)
//   const [theme, setTheme] = useState(
//     () => localStorage.getItem("rcc-theme") || "dark"
//   );

//   useEffect(() => {
//     document.documentElement.setAttribute("data-theme", theme);
//     localStorage.setItem("rcc-theme", theme);
//   }, [theme]);

//   const toggleTheme = () => {
//     setTheme((prev) => (prev === "dark" ? "light" : "dark"));
//   };

//   return (
//     <header
//       className="sticky top-0 z-50 border-b-2 shadow-lg transition-colors duration-300"
//       style={{
//         backgroundColor: "var(--nav-bg)",
//         color: "var(--nav-text)",
//         borderColor: "var(--nav-border)",
//       }}
//     >
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         {/* Height badha kar h-24 ki hai */}
//         <div className="flex items-center justify-between h-24">
//           {/* Logo + Image Style Text */}
//           <Link to="/" className="flex items-center gap-3 shrink-0 group">
//             <img
//               src="/logo.png"
//               alt="Royal Cine Chairs Logo"
//               className="h-14 w-14 sm:h-16 sm:w-16 object-contain"
//             />
//             <div className="flex flex-col leading-none">
//               <span className="font-display italic font-extrabold text-2xl sm:text-3xl tracking-tight">
//                 <span>Royal Cine </span>
//                 <span className="text-brand-red">Chairs</span>
//               </span>
//               {/* Tagline with lines on both sides */}
//               <div className="flex items-center gap-2 mt-1.5">
//                 <span className="h-[1px] w-4 sm:w-6 bg-current opacity-50" />
//                 <span className="text-[9px] sm:text-[10px] font-medium uppercase tracking-[0.22em] opacity-90">
//                   Cinema &amp; Auditorium Chairs
//                 </span>
//                 <span className="h-[1px] w-4 sm:w-6 bg-current opacity-50" />
//               </div>
//             </div>
//           </Link>

//           {/* Desktop Navigation */}
//           <nav className="hidden lg:flex items-center gap-8">
//             {navLinks.map((link) => (
//               <NavLink
//                 key={link.name}
//                 to={link.path}
//                 className={({ isActive }) =>
//                   `text-sm font-medium tracking-wide transition-colors ${
//                     isActive
//                       ? "text-brand-gold border-b-2 border-brand-gold pb-1"
//                       : "opacity-85 hover:text-brand-red hover:opacity-100"
//                   }`
//                 }
//               >
//                 {link.name}
//               </NavLink>
//             ))}
//           </nav>

//           {/* Right Controls: Theme Toggle + CTA */}
//           <div className="hidden lg:flex items-center gap-3">
//             <button
//               onClick={toggleTheme}
//               title={
//                 theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"
//               }
//               className="p-2.5 rounded-md border border-brand-gold/50 hover:bg-brand-gold/15 transition-colors cursor-pointer"
//               aria-label="Toggle Theme"
//             >
//               {theme === "dark" ? (
//                 <Sun size={18} className="text-brand-gold" />
//               ) : (
//                 <Moon size={18} className="text-brand-navy" />
//               )}
//             </button>

//             <a
//               href={`tel:+91${companyContact.phonePrimary}`}
//               className="flex items-center gap-2 bg-brand-red hover:bg-brand-red-dark text-white text-sm font-semibold px-5 py-2.5 rounded-md border-b-2 border-brand-gold transition-colors"
//             >
//               <Phone size={16} />
//               <span>Get a Quote</span>
//             </a>
//           </div>

//           {/* Mobile Controls */}
//           <div className="flex lg:hidden items-center gap-2">
//             <button
//               onClick={toggleTheme}
//               className="p-2 rounded-md border border-brand-gold/50"
//               aria-label="Toggle Theme"
//             >
//               {theme === "dark" ? (
//                 <Sun size={20} className="text-brand-gold" />
//               ) : (
//                 <Moon size={20} className="text-brand-navy" />
//               )}
//             </button>
//             <button
//               onClick={() => setIsOpen(!isOpen)}
//               className="p-2 hover:text-brand-red transition-colors"
//               aria-label="Toggle Menu"
//             >
//               {isOpen ? <X size={28} /> : <Menu size={28} />}
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Mobile Drawer */}
//       {isOpen && (
//         <div
//           className="lg:hidden border-t border-brand-gold/30 px-4 pt-3 pb-5 space-y-2"
//           style={{ backgroundColor: "var(--site-surface)" }}
//         >
//           {navLinks.map((link) => (
//             <NavLink
//               key={link.name}
//               to={link.path}
//               onClick={() => setIsOpen(false)}
//               className={({ isActive }) =>
//                 `block px-3 py-2.5 rounded-md text-sm font-medium ${
//                   isActive
//                     ? "bg-brand-red text-white"
//                     : "hover:bg-brand-gold/15 hover:text-brand-red"
//                 }`
//               }
//             >
//               {link.name}
//             </NavLink>
//           ))}
//           <a
//             href={`tel:+91${companyContact.phonePrimary}`}
//             className="flex items-center justify-center gap-2 w-full mt-3 bg-brand-red hover:bg-brand-red-dark text-white text-sm font-semibold px-4 py-2.5 rounded-md border-b-2 border-brand-gold"
//           >
//             <Phone size={16} />
//             <span>Call: {companyContact.phonePrimary}</span>
//           </a>
//         </div>
//       )}
//     </header>
//   );
// };

// export default Navbar;