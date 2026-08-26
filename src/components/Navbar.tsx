
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, User, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/context/AuthContext';
import { LoginModal } from './LoginModal';
import { RegisterModal } from './RegisterModal';

export const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);
  const location = useLocation();
  const { isAuthenticated, user, logout } = useAuth();

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const openLoginModal = () => {
    setIsLoginModalOpen(true);
    closeMenu();
  };

  const openRegisterModal = () => {
    setIsRegisterModalOpen(true);
    closeMenu();
  };

  return (
    <>
      <header className="fixed w-full top-0 z-50 bg-white/90 backdrop-blur-md shadow-sm">
        <div className="container-custom py-4">
          <nav className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2">
              <span className="text-2xl font-bold bg-gradient-to-r from-voyager-500 to-voyager-700 bg-clip-text text-transparent">
                Voyager
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <Link 
                to="/" 
                className={`text-sm font-medium transition-colors ${isActive('/') ? 'text-voyager-600' : 'text-gray-600 hover:text-voyager-500'}`}
              >
                Home
              </Link>
              <Link 
                to="/bookings" 
                className={`text-sm font-medium transition-colors ${isActive('/bookings') ? 'text-voyager-600' : 'text-gray-600 hover:text-voyager-500'}`}
              >
                My Bookings
              </Link>
              <Link 
                to="/service" 
                className={`text-sm font-medium transition-colors ${isActive('/service') ? 'text-voyager-600' : 'text-gray-600 hover:text-voyager-500'}`}
              >
                Services
              </Link>
              <Link 
                to="/contact" 
                className={`text-sm font-medium transition-colors ${isActive('/contact') ? 'text-voyager-600' : 'text-gray-600 hover:text-voyager-500'}`}
              >
                Contact
              </Link>
            </div>

            {/* Auth Buttons */}
            <div className="hidden md:flex items-center space-x-4">
              {isAuthenticated ? (
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <div className="h-8 w-8 rounded-full bg-voyager-100 flex items-center justify-center">
                      <User size={16} className="text-voyager-600" />
                    </div>
                    <span className="text-sm font-medium">{user?.name}</span>
                  </div>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={logout}
                    className="text-gray-600 hover:text-voyager-600"
                  >
                    <LogOut size={16} className="mr-2" />
                    Sign Out
                  </Button>
                </div>
              ) : (
                <>
                  <Button 
                    variant="ghost" 
                    onClick={openLoginModal}
                    className="text-voyager-600 hover:bg-voyager-50"
                  >
                    Log In
                  </Button>
                  <Button 
                    variant="default" 
                    onClick={openRegisterModal}
                    className="bg-voyager-600 hover:bg-voyager-700 text-white"
                  >
                    Register
                  </Button>
                </>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={toggleMenu}
              className="md:hidden flex items-center"
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            >
              {isMenuOpen ? (
                <X size={24} className="text-voyager-600" />
              ) : (
                <Menu size={24} className="text-voyager-600" />
              )}
            </button>
          </nav>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 animate-slide-down">
            <div className="container-custom py-4 space-y-4">
              <Link 
                to="/" 
                onClick={closeMenu}
                className={`block py-2 text-base font-medium ${isActive('/') ? 'text-voyager-600' : 'text-gray-600'}`}
              >
                Home
              </Link>
              <Link 
                to="/bookings" 
                onClick={closeMenu}
                className={`block py-2 text-base font-medium ${isActive('/bookings') ? 'text-voyager-600' : 'text-gray-600'}`}
              >
                My Bookings
              </Link>
              <Link 
                to="/service" 
                onClick={closeMenu}
                className={`block py-2 text-base font-medium ${isActive('/service') ? 'text-voyager-600' : 'text-gray-600'}`}
              >
                Services
              </Link>
              <Link 
                to="/contact" 
                onClick={closeMenu}
                className={`block py-2 text-base font-medium ${isActive('/contact') ? 'text-voyager-600' : 'text-gray-600'}`}
              >
                Contact
              </Link>

              <div className="pt-4 border-t border-gray-100">
                {isAuthenticated ? (
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <div className="h-8 w-8 rounded-full bg-voyager-100 flex items-center justify-center">
                        <User size={16} className="text-voyager-600" />
                      </div>
                      <span className="text-sm font-medium">{user?.name}</span>
                    </div>
                    <Button 
                      variant="ghost" 
                      onClick={() => { logout(); closeMenu(); }}
                      className="w-full justify-start text-gray-600"
                    >
                      <LogOut size={16} className="mr-2" />
                      Sign Out
                    </Button>
                  </div>
                ) : (
                  <div className="flex flex-col space-y-2">
                    <Button 
                      variant="outline" 
                      onClick={openLoginModal}
                      className="w-full"
                    >
                      Log In
                    </Button>
                    <Button 
                      variant="default" 
                      onClick={openRegisterModal}
                      className="w-full bg-voyager-600 hover:bg-voyager-700 text-white"
                    >
                      Register
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Login/Register Modals */}
      <LoginModal isOpen={isLoginModalOpen} onClose={() => setIsLoginModalOpen(false)} onRegisterClick={() => { setIsLoginModalOpen(false); setIsRegisterModalOpen(true); }} />
      <RegisterModal isOpen={isRegisterModalOpen} onClose={() => setIsRegisterModalOpen(false)} onLoginClick={() => { setIsRegisterModalOpen(false); setIsLoginModalOpen(true); }} />
    </>
  );
};
