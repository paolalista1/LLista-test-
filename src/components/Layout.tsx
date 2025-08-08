
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { navItems } from '@/nav-items';

const Layout = ({ children }: { children: React.ReactNode }) => {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-background text-base">
      <nav className="bg-secondary shadow-soft border-b border-secondary-700 relative z-10">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex">
              <div className="flex-shrink-0 flex items-center">
                <Link to="/" className="text-xl font-display font-semibold text-white">
                  Dress Rental Manager
                </Link>
              </div>
              <div className="hidden sm:ml-8 sm:flex sm:space-x-8">
                {navItems.map((item) => {
                  // Clone the icon element and apply white navigation icon class
                  const whiteIcon = React.cloneElement(item.icon, { 
                    className: 'h-5 w-5 nav-icon-white'
                  });
                  return (
                    <Link
                      key={item.title}
                      to={item.to}
                      className={cn(
                        'inline-flex items-center px-1 pt-1 border-b-2 text-base font-medium transition-colors duration-200 text-white',
                        location.pathname === item.to
                          ? 'border-white bg-secondary-600'
                          : 'border-transparent hover:border-white hover:bg-secondary-500'
                      )}
                    >
                      {whiteIcon}
                      <span className="ml-2 text-white">{item.title}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </nav>

      <main className="w-full py-8 px-4 sm:px-6 lg:px-8 content-wrapper">
        {children}
      </main>
    </div>
  );
};

export default Layout;
