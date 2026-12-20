import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import VoxDeskLogo from './VoxDeskLogo';

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isHome = location.pathname === '/';
  const isCustomerFlow = ['/report', '/review', '/confirmation'].includes(location.pathname);
  const isTrack = location.pathname === '/track';

  const handleNavAnchor = (anchor) => {
    setMobileMenuOpen(false);
    if (!isHome) {
      navigate(`/${anchor}`);
    } else {
      const element = document.querySelector(anchor);
      if (element) {
        element.scrollIntoView({ behavior: 'auto' });
      }
    }
  };

  return (
    <header className="bg-[#ffffff] border-b border-[#bececd] sticky top-0 z-40">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
        <Link
          to="/"
          className="inline-flex items-center min-h-[44px] rounded-[6px] vox-link"
          aria-label="VoxDesk AI Home"
        >
          <VoxDeskLogo size="md" />
        </Link>

        <nav className="hidden md:flex items-center gap-7 text-[14px] font-normal text-[#081e1c]" aria-label="Main Navigation">
          <button
            type="button"
            onClick={() => handleNavAnchor('#how-it-works')}
            className="min-h-[44px] px-1 vox-link cursor-pointer"
          >
            Workflow
          </button>
          <button
            type="button"
            onClick={() => handleNavAnchor('#features')}
            className="min-h-[44px] px-1 vox-link cursor-pointer"
          >
            Architecture
          </button>
          <Link
            to="/track"
            className={`min-h-[44px] px-1 inline-flex items-center vox-link ${
              isTrack ? 'underline underline-offset-4 decoration-[#993430] font-semibold' : ''
            }`}
          >
            Track a ticket
          </Link>
        </nav>

        <div className="hidden md:flex items-center gap-6 text-[14px]">
          <Link
            to="/admin"
            className="min-h-[44px] px-1 inline-flex items-center text-[#455d5b] vox-link"
          >
            Admin sign in
          </Link>

          {!isCustomerFlow && !isHome && (
            <Link
              to="/report"
              className="min-h-[44px] px-4 inline-flex items-center justify-center vox-nav-secondary"
            >
              Report an issue
            </Link>
          )}
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden min-w-[44px] min-h-[44px] inline-flex items-center justify-center vox-nav-secondary"
          aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#bececd] bg-[#ffffff] px-5 py-4 space-y-2 shadow-[0_12px_24px_rgba(8,30,28,0.10)]">
          <nav className="flex flex-col text-[15px] text-[#081e1c]" aria-label="Mobile Navigation">
            <button
              type="button"
              onClick={() => handleNavAnchor('#how-it-works')}
              className="text-left min-h-[44px] py-2 vox-link"
            >
              Workflow
            </button>
            <button
              type="button"
              onClick={() => handleNavAnchor('#features')}
              className="text-left min-h-[44px] py-2 vox-link"
            >
              Architecture
            </button>
            <Link
              to="/track"
              onClick={() => setMobileMenuOpen(false)}
              className="min-h-[44px] py-2 inline-flex items-center vox-link"
            >
              Track a ticket
            </Link>
            <Link
              to="/admin"
              onClick={() => setMobileMenuOpen(false)}
              className="min-h-[44px] py-2 inline-flex items-center text-[#455d5b] vox-link"
            >
              Admin sign in
            </Link>
          </nav>

          {!isCustomerFlow && (
            <div className="pt-2 border-t border-[#bececd]">
              <Link
                to="/report"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full min-h-[44px] inline-flex items-center justify-center px-4 py-2.5 text-[14px] vox-cta"
              >
                Report an issue with voice
              </Link>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
