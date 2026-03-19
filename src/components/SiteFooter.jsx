function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-block">
        <h3>Address:</h3>
        <p>Somestreet 232</p>
        <p>Luxemborg</p>
      </div>

      <div className="footer-block">
        <h3>Contact:</h3>
        <p>Email: somemail@mail.com</p>
        <p>Phone: 44332343</p>
      </div>

      <div className="footer-block">
        <h3>With special thanks to</h3>
        <p>
          <a href="https://dictionaryapi.dev/" target="_blank" rel="noreferrer">
            https://dictionaryapi.dev/
          </a>
        </p>
        <p>For the awesome API</p>
      </div>
    </footer>
  )
}

export default SiteFooter
