import { ExternalLink } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export function Footer() {
  return (
    <footer className="border-t border-[#102D46]/10 bg-[#F5F8FA] py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-44 overflow-hidden rounded-lg bg-white px-2 flex items-center justify-center border border-[#102D46]/10">
              <img
                src={siteConfig.logoUrl}
                alt="PERISTAL by Curasense Medical"
                className="h-full w-full object-contain scale-[1.28]"
              />
            </div>
            <p className="text-xs text-slate-500 hidden sm:block">
              {siteConfig.competitionLabel} Innovation Concept
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-slate-600">
            {siteConfig.navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className="hover:text-[#147D83] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href={siteConfig.simulationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-[#147D83] hover:text-[#102D46]"
            >
              Live Simulation
              <ExternalLink className="h-3 w-3" />
            </a>
          </nav>
        </div>

        <div className="mt-8 border-t border-[#102D46]/10 pt-6 text-xs leading-relaxed text-slate-500 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <p>
            Peristal is a proposed monitoring concept demonstrated via software
            simulation with synthetic data. Not a clinically validated medical device.
          </p>
          <p className="shrink-0">
            &copy; {new Date().getFullYear()} PERISTAL Project
          </p>
        </div>
      </div>
    </footer>
  );
}
