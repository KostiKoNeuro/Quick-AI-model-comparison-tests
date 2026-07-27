export const Header = () => (
  <header className="site-header">
    <a className="brand" href="#" aria-label="SeatRush home">
      <span className="brand-mark" aria-hidden="true">
        S
      </span>
      <span className="brand-copy">
        <strong>SeatRush</strong>
        <small>Cinema booking</small>
      </span>
    </a>
    <div className="header-meta">
      <span className="venue-pill">
        <span className="status-dot" aria-hidden="true" />
        Grand Hall
      </span>
      <span className="screen-label">Screen 01</span>
    </div>
  </header>
);
