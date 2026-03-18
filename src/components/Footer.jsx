function Footer() {
  return (
    <footer id="contact" className="site-footer">
      <div className="container footer-content">
        <h3>Eesa Builders</h3>
        <p className="footer-contact-row">
          <span>Email: hello@eesabuilders.com</span>
          <span className="footer-divider" aria-hidden="true">
            |
          </span>
          <span className="footer-phone">Phone: +91 9941506769</span>
        </p>
        <p className="copyright">
          {new Date().getFullYear()} Eesa Builders. All rights reserved.
        </p>
      </div>
    </footer>
  )
}

export default Footer
