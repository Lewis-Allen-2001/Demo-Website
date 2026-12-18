export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap foot-bar">
        <span className="logo" aria-hidden="true">
          Proof<span>.</span>
        </span>
        <div className="foot-text">
          <p>
            <strong>Website accessibility.</strong> We aim to meet WCAG 2.2 level AA. The site works with a keyboard,
            browser zoom up to 400% and your device&apos;s text size, dark mode and high-contrast settings. Found
            something hard to use? Email hello@proof-bakery.example or call 0114 496 0123 and we&apos;ll fix it, or
            take your booking by phone.
          </p>
          <p>
            Demo website by <a href="https://lewis-allen-2001.github.io/portfolio/">Lewis Allen</a>. Proof is a
            fictional café; the address and phone number are made up.
          </p>
        </div>
      </div>
    </footer>
  );
}
