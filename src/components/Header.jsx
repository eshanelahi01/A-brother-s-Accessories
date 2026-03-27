import { useMemo, useState } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import { categories, siteConfig } from "../data/content";
import { useCart } from "../context/CartContext";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/shop", label: "Explore Store" },
  { to: "/about", label: "Brands" },
  { to: "/faqs", label: "Reviews" },
  { to: "/contact", label: "Find Us" },
];
const buildCategoryIcon = (body) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80" fill="none">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="80" y2="80" gradientUnits="userSpaceOnUse">
          <stop stop-color="#ffffff" />
          <stop offset="1" stop-color="#dfe9f4" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="76" height="76" rx="24" fill="url(#bg)" stroke="#c6d4e2"/>
      ${body}
    </svg>
  `)}`;

const iconMap = {
  "mobile-covers": buildCategoryIcon('<rect x="24" y="14" width="32" height="52" rx="9" fill="#1d4f78"/><rect x="29" y="21" width="22" height="37" rx="6" fill="#f6f8fb"/><circle cx="40" cy="19" r="2" fill="#f0c64f"/>'),
  chargers: buildCategoryIcon('<rect x="25" y="16" width="30" height="28" rx="8" fill="#1d4f78"/><rect x="31" y="44" width="18" height="12" rx="4" fill="#f0c64f"/><rect x="31" y="10" width="4" height="10" rx="2" fill="#1d4f78"/><rect x="45" y="10" width="4" height="10" rx="2" fill="#1d4f78"/>'),
  "fast-chargers": buildCategoryIcon('<rect x="24" y="15" width="32" height="30" rx="9" fill="#1d4f78"/><path d="M44 26h-6l3-8-9 12h6l-3 8 9-12Z" fill="#f0c64f"/><rect x="30" y="45" width="20" height="12" rx="4" fill="#c6d4e2"/>'),
  "data-cables": buildCategoryIcon('<path d="M26 20c0 12 6 12 6 20s-6 8-6 18" stroke="#1d4f78" stroke-width="6" stroke-linecap="round"/><path d="M54 20c0 12-6 12-6 20s6 8 6 18" stroke="#1d4f78" stroke-width="6" stroke-linecap="round"/><rect x="20" y="14" width="12" height="10" rx="3" fill="#f0c64f"/><rect x="48" y="14" width="12" height="10" rx="3" fill="#f0c64f"/>'),
  "earphones-handsfree": buildCategoryIcon('<path d="M24 42a16 16 0 1 1 32 0" stroke="#1d4f78" stroke-width="6"/><rect x="20" y="42" width="10" height="18" rx="5" fill="#1d4f78"/><rect x="50" y="42" width="10" height="18" rx="5" fill="#1d4f78"/><circle cx="40" cy="26" r="4" fill="#f0c64f"/>'),
  "wireless-earbuds": buildCategoryIcon('<path d="M29 20c-5 0-9 4-9 9v13c0 4 3 7 7 7h2V31c0-6 4-11 10-11h2Z" fill="#1d4f78"/><path d="M51 20c5 0 9 4 9 9v13c0 4-3 7-7 7h-2V31c0-6-4-11-10-11h-2Z" fill="#1d4f78"/><circle cx="30" cy="53" r="4" fill="#f0c64f"/><circle cx="50" cy="53" r="4" fill="#f0c64f"/>'),
  "power-banks": buildCategoryIcon('<rect x="24" y="18" width="32" height="44" rx="8" fill="#1d4f78"/><rect x="34" y="13" width="12" height="6" rx="2" fill="#1d4f78"/><rect x="30" y="28" width="20" height="6" rx="3" fill="#f0c64f"/><rect x="30" y="38" width="14" height="6" rx="3" fill="#dfe9f4"/>'),
  "screen-protectors": buildCategoryIcon('<rect x="22" y="14" width="36" height="52" rx="10" fill="#d7e6f2" stroke="#1d4f78" stroke-width="3"/><path d="M31 44l7-8 5 5 8-11" stroke="#1d4f78" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="50" cy="26" r="3" fill="#f0c64f"/>'),
  "mobile-stands": buildCategoryIcon('<path d="M24 58h32" stroke="#1d4f78" stroke-width="6" stroke-linecap="round"/><path d="M31 50l9-22 9 22" stroke="#1d4f78" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><rect x="32" y="18" width="16" height="8" rx="4" fill="#f0c64f"/>'),
  "smart-watches": buildCategoryIcon('<rect x="28" y="10" width="24" height="60" rx="8" fill="#1d4f78"/><rect x="22" y="24" width="36" height="32" rx="10" fill="#f6f8fb" stroke="#1d4f78" stroke-width="3"/><circle cx="40" cy="40" r="8" fill="#f0c64f"/>'),
  "car-chargers": buildCategoryIcon('<path d="M31 18h18l4 16H27l4-16Z" fill="#1d4f78"/><rect x="35" y="34" width="10" height="18" rx="4" fill="#f0c64f"/><path d="M27 30h26" stroke="#dfe9f4" stroke-width="3"/><rect x="35" y="12" width="4" height="8" rx="2" fill="#1d4f78"/><rect x="41" y="12" width="4" height="8" rx="2" fill="#1d4f78"/>'),
  "misc-accessories": buildCategoryIcon('<circle cx="28" cy="32" r="8" fill="#1d4f78"/><circle cx="52" cy="28" r="7" fill="#f0c64f"/><rect x="26" y="44" width="28" height="14" rx="7" fill="#1d4f78"/><path d="M34 48h12" stroke="#dfe9f4" stroke-width="3" stroke-linecap="round"/>'),
};


export default function Header() {
  const { itemCount } = useCart();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [search, setSearch] = useState("");

  const featuredCategories = useMemo(() => categories.slice(0, 8), []);

  function closeMenu() {
    setMobileOpen(false);
  }

  function handleSearch(event) {
    event.preventDefault();
    const query = search.trim();
    navigate(query ? `/shop?q=${encodeURIComponent(query)}` : "/shop");
    closeMenu();
  }

  return (
    <header className="site-header">
      <div className="utility-bar">
        <div className="utility-bar__inner">
          <div className="utility-item-group">
            <a href={siteConfig.phoneHref}>{siteConfig.phoneDisplay}</a>
            <span>{siteConfig.locality}</span>
            <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
          </div>
          <div className="utility-item-group utility-item-group--social">
            <a href={siteConfig.whatsappHref} target="_blank" rel="noreferrer">WhatsApp</a>
            <a href={siteConfig.mapsHref} target="_blank" rel="noreferrer">Google Maps</a>
          </div>
        </div>
      </div>

      <div className="header-main">
        <div className="nav-shell nav-shell--main">
          <Link className="brand" to="/" onClick={closeMenu}>
            <span className="brand-mark">AB</span>
            <span>
              <strong>{siteConfig.shortName}</strong>
              <small>& Accessories</small>
            </span>
          </Link>

          <form className="header-search" onSubmit={handleSearch}>
            <button className="category-trigger" type="button">All Categories</button>
            <input
              type="search"
              placeholder="Search for products..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
            <button className="search-submit" type="submit">Search</button>
          </form>

          <div className="header-actions">
            <Link className="header-link" to="/contact">Login/Register</Link>
            <Link className="cart-link" to="/cart" aria-label="View cart">
              Cart
              <span>{itemCount}</span>
            </Link>
            <button className="menu-toggle" type="button" onClick={() => setMobileOpen((current) => !current)}>
              Menu
            </button>
          </div>
        </div>
      </div>

      <div className="primary-nav-wrap">
        <div className="nav-shell nav-shell--nav">
          <nav className="primary-nav" aria-label="Primary navigation">
            {navItems.map((item) => (
              <NavLink key={item.to} to={item.to} onClick={closeMenu}>
                {item.label}
              </NavLink>
            ))}
            <NavLink to="/categories/mobile-covers" onClick={closeMenu}>Accessories</NavLink>
          </nav>
        </div>
      </div>

      <div className="category-strip-wrap">
        <div className="category-strip">
          {featuredCategories.map((category) => (
            <Link key={category.slug} className="category-pill" to={`/categories/${category.slug}`} onClick={closeMenu}>
              <span className="category-pill__icon"><img src={iconMap[category.slug]} alt="" loading="lazy" /></span>
              <span>{category.name.replace(" / ", " ")}</span>
            </Link>
          ))}
        </div>
      </div>

      {mobileOpen ? (
        <div className="mobile-menu">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} onClick={closeMenu}>
              {item.label}
            </NavLink>
          ))}
          {featuredCategories.map((category) => (
            <Link key={category.slug} to={`/categories/${category.slug}`} onClick={closeMenu}>
              {category.name}
            </Link>
          ))}
        </div>
      ) : null}
    </header>
  );
}








