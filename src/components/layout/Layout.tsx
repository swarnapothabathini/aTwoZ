import React from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { GlobalSearchModal } from '../search/GlobalSearchModal';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <GlobalSearchModal />
    </div>
  );
};
