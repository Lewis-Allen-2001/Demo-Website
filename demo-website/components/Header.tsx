export default function Header() {
  return (
    <header className="top">
      <div className="wrap bar">
        <a className="logo" href="#home" aria-label="Proof, home">
          Proof<span aria-hidden="true">.</span>
        </a>
        <nav aria-label="Main">
          <a href="#about">About</a>
          <a href="#menu">Menu</a>
          <a href="#access">Access</a>
          <a href="#visit">Visit</a>
          <a className="btn small" href="#book">
            Book a table
          </a>
        </nav>
      </div>
    </header>
  );
}
