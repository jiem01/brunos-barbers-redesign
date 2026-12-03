function NavLink({ to, currentRoute, label, onClick }) {
  const isActive = currentRoute === to

  return (
    <a
      href={`#${to}`}
      className={`nav-link px-3${isActive ? ' active fw-bold' : ''}`}
      aria-current={isActive ? 'page' : undefined}
      onClick={onClick}
    >
      {label}
    </a>
  )
}

export default NavLink
