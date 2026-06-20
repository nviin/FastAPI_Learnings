import React from 'react';

export const Navbar: React.FC = () => {
  return (
    <nav className="bg-slate-800 text-white p-4 shadow-sm">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-lg font-bold tracking-tight">E-Commerce Management Panel</h1>
        <span className="text-xs bg-emerald-500/20 text-emerald-400 px-2.5 py-1 rounded-full font-mono font-medium">
          Connected to FastAPI
        </span>
      </div>
    </nav>
  );
};