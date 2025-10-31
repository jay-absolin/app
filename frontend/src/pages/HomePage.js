import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChefHat, Wine, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';

const HomePage = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/cafe-plus?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background Image with Blur */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('https://customer-assets.emergentagent.com/job_bwp-dining-portal/artifacts/d7ezwh9u_WhatsApp%20Image%202020-08-01%20at%2010.11.29%20AM%20%281%29.webp')`,
          filter: 'blur(4px)',
          transform: 'scale(1.1)'
        }}
      />
      
      {/* Overlay for better readability */}
      <div 
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(135deg, rgba(250, 246, 242, 0.92) 0%, rgba(250, 246, 242, 0.85) 100%)'
        }}
      />

      {/* Main Content */}
      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Header */}
        <header className="pt-8 px-4 md:px-8">
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            <img 
              src="https://customer-assets.emergentagent.com/job_73aa9854-02c3-4e96-b6f7-aacb25429e3f/artifacts/u8l73q6i_bwp-logo.webp"
              alt="Best Western Plus"
              className="h-16 md:h-20"
            />
            <button
              onClick={() => navigate('/admin/login')}
              className="text-sm text-burgundy hover:text-burgundy-dark font-medium"
              data-testid="admin-login-link"
              style={{ color: 'var(--burgundy)' }}
            >
              Admin
            </button>
          </div>
        </header>

        {/* Hero Section */}
        <main className="flex-1 flex items-center justify-center px-4 py-12">
          <div className="max-w-4xl mx-auto text-center space-y-12">
            {/* Title */}
            <div className="space-y-4">
              <h1 
                className="text-5xl sm:text-6xl lg:text-7xl leading-tight"
                style={{ color: 'var(--burgundy)' }}
                data-testid="main-title"
              >
                ENTER THE AMAZING<br />DINING & BAR EXPERIENCE
              </h1>
              <p 
                className="text-lg sm:text-xl max-w-2xl mx-auto font-light"
                style={{ color: 'var(--charcoal)' }}
              >
                Discover culinary excellence at Hotel Tejvivaan
              </p>
            </div>

            {/* Search Bar */}
            <form onSubmit={handleSearch} className="max-w-2xl mx-auto">
              <div className="glass relative rounded-full p-2 shadow-xl">
                <Input
                  type="text"
                  placeholder="Search for dishes, beverages, or cuisines..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-6 py-4 bg-transparent border-none text-base focus:outline-none focus:ring-0"
                  data-testid="home-search-input"
                  style={{ color: 'var(--charcoal)' }}
                />
                <button
                  type="submit"
                  className="absolute right-3 top-1/2 -translate-y-1/2 btn-primary"
                  data-testid="home-search-button"
                >
                  <Search size={20} />
                  Search
                </button>
              </div>
            </form>

            {/* Outlet Cards */}
            <div className="grid md:grid-cols-2 gap-8 mt-16">
              {/* Café Plus Card */}
              <div
                onClick={() => navigate('/cafe-plus')}
                className="glass-burgundy rounded-3xl p-8 cursor-pointer group hover:shadow-2xl"
                data-testid="cafe-plus-card"
              >
                <div className="flex flex-col items-center space-y-6">
                  <img
                    src="https://customer-assets.emergentagent.com/job_73aa9854-02c3-4e96-b6f7-aacb25429e3f/artifacts/vsh9cckr_cafe-plus-logo.png"
                    alt="Café Plus"
                    className="h-32 w-auto object-contain"
                  />
                  <div className="text-center space-y-3">
                    <h2 className="text-2xl" style={{ color: 'var(--burgundy)' }}>
                      All-Day Dining
                    </h2>
                    <p className="text-sm" style={{ color: 'var(--charcoal)' }}>
                      Breakfast, Lunch & Dinner with a diverse menu
                    </p>
                  </div>
                  <div className="flex items-center gap-2 text-burgundy group-hover:translate-x-2" style={{ color: 'var(--burgundy)' }}>
                    <ChefHat size={20} />
                    <span className="font-medium">Explore Menu</span>
                  </div>
                </div>
              </div>

              {/* Plus One Card */}
              <div
                onClick={() => navigate('/plus-one')}
                className="glass-burgundy rounded-3xl p-8 cursor-pointer group hover:shadow-2xl"
                data-testid="plus-one-card"
              >
                <div className="flex flex-col items-center space-y-6">
                  <img
                    src="https://customer-assets.emergentagent.com/job_73aa9854-02c3-4e96-b6f7-aacb25429e3f/artifacts/1h8gw4xh_plus-one-logo.png"
                    alt="Plus One"
                    className="h-32 w-auto object-contain"
                  />
                  <div className="text-center space-y-3">
                    <h2 className="text-2xl" style={{ color: 'var(--burgundy)' }}>
                      The Cocktail Bar
                    </h2>
                    <p className="text-sm" style={{ color: 'var(--charcoal)' }}>
                      Premium cocktails, spirits & beverages
                    </p>
                  </div>
                  <div className="flex items-center gap-2 text-burgundy group-hover:translate-x-2" style={{ color: 'var(--burgundy)' }}>
                    <Wine size={20} />
                    <span className="font-medium">Explore Menu</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="py-6 text-center text-sm" style={{ color: 'var(--charcoal)' }}>
          <p>© 2025 Best Western Plus Hotel Tejvivaan. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
};

export default HomePage;