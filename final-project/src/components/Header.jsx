function Header({ logo, title, subtitle }) {
  return (
    <header className="site-header">
      <img className="site-header__logo" src={logo} alt="Code Guardians logo" />
      <div className="site-header__content">
        <h1 className="site-header__title">{title}</h1>
        <p className="site-header__subtitle">{subtitle}</p>
      </div>
    </header>
  )
}

export default Header
