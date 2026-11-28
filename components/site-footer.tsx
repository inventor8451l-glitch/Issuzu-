import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div>
          <Link href="/" className="brand footer-brand">
            <span className="brand-mark">
              <img
                src="https://d2ekrm2045sfs2.cloudfront.net/cms/2024/08/15071202/Isuzu-Logo-hIGH-rES.webp"
                alt="ISUZU"
              />
            </span>
            <span className="brand-copy">
              <strong>MOTORS</strong>
              <small>EAST AFRICA</small>
            </span>
          </Link>
          <p className="footer-note">
            A more considered way to find, compare and source vehicles across East Africa.
          </p>
        </div>

        <div className="footer-links">
          <div className="footer-admin">
            <b>ADMINISTRATION</b>
            <Link href="/admin/login" aria-label="Open admin portal">
              Admin portal <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <div>
            <b>DISCOVER</b>
            <Link href="/cars">Browse all vehicles</Link>
            <Link href="/find-car">Find a vehicle</Link>
            <Link href="/contact">Contact Eve</Link>
          </div>
          <div>
            <b>GET IN TOUCH</b>
            <a href="tel:+254706672784">+254 706 672784</a>
            <a href="https://wa.me/254706672784" target="_blank" rel="noopener noreferrer">
              WhatsApp ↗
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Isuzu Motors. All rights reserved.</span>
        <span>Kenya · East Africa</span>
      </div>
    </footer>
  );
}