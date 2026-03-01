interface FooterProps {
  onContactClick: () => void;
}

export function Footer({ onContactClick }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-white/10 bg-obsidian py-20 px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-12 mb-16">
          {/* INFO? */}
          <div className="text-center md:text-left">
            <h2 className="text-2xl font-bold tracking-tighter bg-linear-to-r from-ember to-ruby bg-clip-text text-transparent mb-6">
              Strahinja Maric.
            </h2>
            <p className="text-slate-400 text-lg max-w-sm leading-relaxed mb-8">
              Currently open to new opportunities and collaborations.
            </p>
            <div className="flex gap-4 justify-center md:justify-start">
              <button
                onClick={onContactClick}
                className="px-6 py-3 bg-garnet/20 border border-ruby/20 text-ruby font-bold rounded-full hover:bg-ruby hover:text-white transition-all text-sm cursor-pointer"
              >
                CONTACT ME
              </button>
            </div>
          </div>

          {/* SOCIALS */}
          <div className="flex flex-col items-center gap-6">
            <h3 className="text-white font-mono text-xs uppercase tracking-widest leading-none">
              / Socials
            </h3>
            <ul className="text-slate-400 flex flex-wrap justify-center items-center gap-10 leading-none">
              <li>
                <a
                  href="https://github.com/strahinja0420"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-ruby transition-colors flex items-center gap-2"
                >
                  GitHub <span className="text-xs">↗</span>
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/strahinja-maric-640bba150/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-ruby transition-colors flex items-center gap-2"
                >
                  LinkedIn <span className="text-xs">↗</span>
                </a>
              </li>
              <li>
                <a
                  href="https://www.facebook.com/strahinja.69"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-ruby transition-colors flex items-center gap-2"
                >
                  Facebook <span className="text-xs">↗</span>
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/r_lfstyle"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-ruby transition-colors flex items-center gap-2"
                >
                  Instagram <span className="text-xs">↗</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="flex justify-between items-center pt-8 border-t border-white/5 text-slate-500 text-sm gap-4">
          <div className="flex gap-8">
            <p>© {currentYear} Strahinja Maric</p>
          </div>
          <div>
            <p>Made with ❤️</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
