import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="border-t border-white/5 mt-20">
      <div className="section-container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-rm-gold/10 border border-rm-gold/30 flex items-center justify-center">
                <span className="text-rm-gold font-display text-lg">RM</span>
              </div>
              <div>
                <div className="font-display text-lg tracking-widest">REAL MADRID</div>
                <div className="text-white/40 text-xs tracking-widest">CLUB DE FÚTBOL</div>
              </div>
            </div>
            <p className="text-white/40 text-sm leading-relaxed max-w-xs">
              The most successful football club in history. Hala Madrid y nada más.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-white/70 font-semibold text-sm uppercase tracking-widest mb-4">Navigate</h4>
            <ul className="space-y-2">
              {[['/', 'Home'], ['/players', 'Players'], ['/matches', 'Matches'], ['/fixtures', 'Fixtures'], ['/coaches', 'Coaches']].map(([to, label]) => (
                <li key={to}>
                  <Link to={to} className="text-white/40 hover:text-rm-gold text-sm transition-colors">{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Club Stats */}
          <div>
            <h4 className="text-white/70 font-semibold text-sm uppercase tracking-widest mb-4">Club</h4>
            <ul className="space-y-2 text-sm text-white/40">
              <li>Founded: <span className="text-white/60">1902</span></li>
              <li>Stadium: <span className="text-white/60">Santiago Bernabéu</span></li>
              <li>Capacity: <span className="text-white/60">85,454</span></li>
              <li>UCL Titles: <span className="text-rm-gold font-semibold">15</span></li>
            </ul>
          </div>
        </div>

        <div className="gold-divider my-8" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-white/30 text-xs">
          <p>© {new Date().getFullYear()} Real Madrid CF Management Platform</p>
          <p>Built with ❤️ for Madridistas worldwide</p>
        </div>
      </div>
    </footer>
  );
}
