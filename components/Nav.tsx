export default function Nav() {
  return (
    <nav className="nav" id="nav">
      <a className="logo" href="#">
        <span className="logo-mark">E&amp;B</span>Ember &amp; Bun
      </a>
      <div className="links">
        <a href="#" className="active">Home</a>
        <a href="#about">About</a>
        <a href="#menu">Products</a>
        <a href="#about">Overview</a>
        <a href="#contact">Contact</a>
      </div>
      <div className="actions">
        <a className="pill" href="#">Sign In</a>
        <svg className="icon" viewBox="0 0 24 24" aria-label="Search">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        <svg className="icon" viewBox="0 0 24 24" aria-label="Cart">
          <path d="M5 7h14l-1.5 12h-11z" />
          <path d="M9 7a3 3 0 0 1 6 0" />
        </svg>
        <svg className="icon burger-menu" viewBox="0 0 24 24" aria-label="Menu">
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
      </div>
    </nav>
  );
}
