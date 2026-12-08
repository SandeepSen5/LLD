import "./holyGrail.css";

export default function HolyGrailPage() {
  return (
    <div className="hg-page">
      <header className="hg-header">Header</header>
      <div className="hg-columns">
        <nav className="hg-nav">Navigation</nav>
        <main className="hg-main">Main</main>
        <aside className="hg-aside">Sidebar</aside>
      </div>
      <footer className="hg-footer">Footer</footer>
    </div>
  );
}
