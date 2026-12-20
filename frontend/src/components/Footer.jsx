import React from 'react';
import { Link } from 'react-router-dom';
import VoxDeskLogo from './VoxDeskLogo';

export default function Footer() {
  return (
    <footer className="bg-[#ffffff] border-t border-[#bececd] text-[#455d5b] text-[14px]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-[#bececd]">
          <div className="md:col-span-5 space-y-3 text-left">
            <Link to="/" className="inline-flex items-center min-h-[44px] rounded-[6px] vox-link">
              <VoxDeskLogo size="md" />
            </Link>
            <p className="text-[14px] text-[#455d5b] max-w-[38ch] leading-[1.55]">
              Voice complaint intake and deterministic ticket routing built on Groq Whisper, Gemini, and PostgreSQL.
            </p>
          </div>

          <div className="md:col-span-3 space-y-2 text-left">
            <h2 className="text-[14px] font-semibold text-[#081e1c]">
              Customer desk
            </h2>
            <ul className="space-y-1 text-[14px]">
              <li>
                <Link to="/report" className="min-h-[44px] inline-flex items-center vox-link">
                  Report an issue with voice
                </Link>
              </li>
              <li>
                <Link to="/track" className="min-h-[44px] inline-flex items-center vox-link">
                  Track a ticket
                </Link>
              </li>
              <li>
                <a href="#how-it-works" className="min-h-[44px] inline-flex items-center vox-link">
                  From voice to ticket
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-2 text-left">
            <h2 className="text-[14px] font-semibold text-[#081e1c]">
              Operations
            </h2>
            <p className="text-[14px] text-[#455d5b] leading-[1.55]">
              Role-based admin queue for reviewing transcripts, department capacity, and audit logs.
            </p>
            <div>
              <Link
                to="/admin"
                className="min-h-[44px] inline-flex items-center text-[14px] font-semibold underline underline-offset-4 decoration-[#bececd] vox-link"
              >
                Admin sign in
              </Link>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[14px] text-[#455d5b]">
          <p>© {new Date().getFullYear()} VoxDesk AI.</p>
          <p className="tabular-nums">44.1 kHz • Mono intake · Up to 45 s</p>
        </div>
      </div>
    </footer>
  );
}
