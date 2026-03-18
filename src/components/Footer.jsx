function Footer() {
  return (
    <footer id="contact" className="site-footer">
      <div className="container footer-content">
        <h3>Eesa Builders</h3>
        <p>Email: hello@eesabuilders.com | Phone: +91 98765 43210</p>
        <p className="copyright">
          {new Date().getFullYear()} Eesa Builders. All rights reserved.
        </p>
      </div>
    </footer>
  )
}

export default Footer
