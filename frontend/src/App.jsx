import React, { useState, Suspense, lazy } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import VoiceComplaint from './pages/VoiceComplaint';

const ReviewComplaint = lazy(() => import('./pages/ReviewComplaint'));
const TicketConfirmation = lazy(() => import('./pages/TicketConfirmation'));
const TrackTicket = lazy(() => import('./pages/TrackTicket'));
const AdminDashboard = lazy(() => import('./pages/AdminDashboard'));
const NotFound = lazy(() => import('./pages/NotFound'));

export default function App() {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');
  const isReport = location.pathname === '/report';

  const [activeTranscript, setActiveTranscript] = useState('');
  const [createdTicketResult, setCreatedTicketResult] = useState(null);

  return (
    <div className="min-h-screen bg-[#eceef1] font-sans text-[#081e1c] flex flex-col selection:bg-[#993430]/15 selection:text-[#081e1c]">
      {/* Hide customer navbar on admin dashboard to match reference Screen 6 */}
      {!isAdmin && <Navbar />}

      <main className="flex-1">
        <Suspense fallback={null}>
          <Routes>
            {/* Screen 1: Landing / Home Page */}
            <Route path="/" element={<Home />} />

            {/* Screen 2: Customer Voice Complaint (Record) */}
            <Route
              path="/report"
              element={<VoiceComplaint onTranscriptReady={setActiveTranscript} />}
            />

            {/* Screen 3: Customer Review Transcript & Submit */}
            <Route
              path="/review"
              element={
                <ReviewComplaint
                  transcript={activeTranscript}
                  onTicketCreated={setCreatedTicketResult}
                />
              }
            />

            {/* Screen 4: Customer Confirmation (Voice + Details) */}
            <Route
              path="/confirmation"
              element={<TicketConfirmation ticketResult={createdTicketResult} />}
            />

            {/* Screen 5: Track Ticket (Customer) */}
            <Route path="/track" element={<TrackTicket />} />

            {/* Screen 6: Admin Dashboard & All 5 Sections via shared layout */}
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/:tab" element={<AdminDashboard />} />

            {/* 404 Catch-All Route */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>

      {/* Main Footer on standard pages; minimal footer on recording page to prevent scroll overflow */}
      {!isAdmin && !isReport && <Footer />}
      {!isAdmin && isReport && (
        <footer className="py-3 text-center text-[11px] text-slate-400 border-t border-[#1F2937] bg-[#111827]">
          VoxDesk AI • Privacy Protected In-Memory Transcription • VocalLabs Hackathon Edition
        </footer>
      )}
    </div>
  );
}
