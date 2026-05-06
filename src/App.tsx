/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Chat } from './components/Chat';

export default function App() {
  return (
    <div className="min-h-screen bg-natural-bg font-sans selection:bg-natural-earth/20 selection:text-natural-earth">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-8 py-6 border-b border-natural-border bg-white/50 backdrop-blur-md sticky top-0 z-20">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-natural-olive flex items-center justify-center text-white font-bold italic font-serif">B</div>
          <span className="text-2xl font-semibold tracking-tight font-serif">BookTime <span className="text-natural-earth font-light">Консьєрж</span></span>
        </div>
        <div className="hidden md:flex gap-8 text-[10px] uppercase tracking-widest font-bold text-natural-muted">
          <a href="#" className="hover:text-natural-olive transition-colors">Послуги</a>
          <a href="#" className="hover:text-natural-olive transition-colors">Бронювання</a>
          <a href="#" className="hover:text-natural-olive transition-colors">Підтримка</a>
        </div>
      </nav>

      <main className="h-[calc(100vh-89px)] overflow-hidden">
        <Chat />
      </main>
    </div>
  );
}
