import React, { useState, lazy, Suspense } from 'react';
import { motion } from 'framer-motion';
import { LayoutDashboard, UserCheck, FileText, Image as ImageIcon, Settings as SettingsIcon, LogOut, ArrowLeft, Lock, Star, Eye, EyeOff, Gift, Building2, BarChart2, Sun, Moon, Mail } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { DashboardHome } from './DashboardHome';
import { ExpertManager } from './ExpertManager';
import { BlogManager } from './BlogManager';
import { MediaLibrary } from './MediaLibrary';
import { SiteSettingsEditor } from './SiteSettings';
import { ReviewManager } from './ReviewManager';

import { GalleryManager } from './GalleryManager';
import { ServiceManager } from './ServiceManager';
import { OfferManager } from './OfferManager';
import { NewsletterManager } from './NewsletterManager';
// @ts-ignore
import AdminDashboard from '../../pages/dashboard/AdminDashboard';

const AnalyticsDashboard = lazy(() => import('./AnalyticsDashboard').then(m => ({ default: m.AnalyticsDashboard })));

class AdminErrorBoundary extends React.Component<{ children: React.ReactNode }, { hasError: boolean }> {
  constructor(props: any) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: any, errorInfo: any) {
    console.error("Admin Dashboard Error Boundary caught:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="p-8 bg-bg-surface border border-border-subtle rounded-3xl text-center space-y-4 shadow-sm">
          <div className="w-12 h-12 bg-amber-500/10 text-amber-600 dark:text-amber-400 rounded-full flex items-center justify-center mx-auto text-xl">⚠️</div>
          <h3 className="text-lg font-bold text-text-primary">Something went wrong</h3>
          <p className="text-text-secondary text-xs max-w-sm mx-auto">
            The Collaborations & Camps section could not be loaded. Please try again.
          </p>
          <button
            onClick={() => this.setState({ hasError: false })}
            className="px-4 py-2 bg-brand-primary hover:bg-brand-primary-hover text-text-inverse font-bold rounded-xl text-xs transition-all cursor-pointer"
          >
            Try Again
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

export const AdminLayout: React.FC = () => {
  const { user, isAdmin, login, logout, isLoginPending } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [rememberMe, setRememberMe] = useState(() => {
    localStorage.removeItem('zk_admin_saved_password');
    return localStorage.getItem('zk_admin_remember_me') === 'true';
  });
  const [username, setUsername] = useState(() => {
    return localStorage.getItem('zk_admin_saved_username') || '';
  });
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'experts' | 'blogs' | 'reviews' | 'media' | 'settings' | 'gallery' | 'services' | 'offers' | 'collaborations' | 'analytics' | 'newsletter'>('dashboard');

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    const success = await login(username, password);
    if (!success) {
      setLoginError('Invalid credentials. Please check your email and password.');
    } else {
      localStorage.removeItem('zk_admin_saved_password');
      if (rememberMe) {
        localStorage.setItem('zk_admin_remember_me', 'true');
        localStorage.setItem('zk_admin_saved_username', username);
      } else {
        localStorage.removeItem('zk_admin_remember_me');
        localStorage.removeItem('zk_admin_saved_username');
      }
    }
  };

  const handleGoogleLogin = async () => {
    setLoginError(null);
    const success = await login();
    if (!success) {
      setLoginError('Google sign-in was cancelled or failed. Verify Google Auth is enabled in Firebase.');
    }
  };

  if (!isAdmin) {
    return (
      <div className="min-h-screen py-24 px-4 flex items-center justify-center relative z-20 bg-bg-secondary">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-md rounded-3xl bg-bg-surface border border-border-subtle p-8 text-text-primary shadow-xl space-y-6"
        >
          <div className="text-center space-y-2">
            <div className="w-16 h-16 rounded-2xl bg-brand-soft border border-brand-primary/25 text-brand-primary flex items-center justify-center mx-auto shadow-sm">
              <Lock size={32} />
            </div>
            <h2 className="text-2xl font-black text-text-primary">Admin Portal</h2>
            <p className="text-xs text-text-secondary">
              Enter admin credentials to manage Experts, Articles, Patient Reviews & Settings.
            </p>
          </div>

          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase text-text-secondary mb-1.5">Username / Email</label>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="zkrehabsphere@gmail.com"
                className="w-full bg-bg-primary border border-border-subtle rounded-xl px-4 py-3 text-sm text-text-primary focus:outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-text-secondary mb-1.5">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-bg-primary border border-border-subtle rounded-xl pl-4 pr-11 py-3 text-sm text-text-primary focus:outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-text-secondary hover:text-brand-primary transition-colors cursor-pointer"
                >
                  {showPassword ? <Eye size={18} /> : <EyeOff size={18} />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between py-1">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="rounded border-border-subtle bg-bg-primary text-brand-primary focus:ring-0 focus:ring-offset-0 cursor-pointer"
                />
                <span className="text-xs text-text-secondary font-bold">Remember Email</span>
              </label>
            </div>

            {user && !isAdmin && (
              <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/30 text-amber-800 dark:text-amber-300 text-xs font-semibold text-center space-y-2">
                <p>
                  Signed in as <span className="font-bold">{user.email}</span>. Please sign in with the authorized admin account (<span className="font-bold">zkrehabsphere@gmail.com</span>).
                </p>
                <button
                  type="button"
                  onClick={logout}
                  className="text-[11px] font-extrabold underline hover:text-brand-primary cursor-pointer"
                >
                  Sign Out &amp; Switch Account
                </button>
              </div>
            )}

            {loginError && (
              <p className="text-xs text-red-600 dark:text-red-400 font-semibold text-center">
                {loginError}
              </p>
            )}

            <button
              type="submit"
              disabled={isLoginPending}
              className="w-full py-3.5 rounded-xl font-extrabold text-accent-cta-text bg-accent-cta hover:bg-accent-cta-hover disabled:opacity-60 transition-all text-xs uppercase tracking-wider shadow-md cursor-pointer"
            >
              {isLoginPending ? 'Signing In...' : 'Sign In to Admin Dashboard'}
            </button>
          </form>

          <div className="relative flex items-center py-1">
            <div className="flex-grow border-t border-border-subtle" />
            <span className="px-3 text-[11px] font-bold uppercase tracking-wider text-text-secondary">or</span>
            <div className="flex-grow border-t border-border-subtle" />
          </div>

          <button
            type="button"
            onClick={handleGoogleLogin}
            disabled={isLoginPending}
            className="w-full py-3 px-4 rounded-xl font-bold text-text-primary bg-bg-surface border border-border-subtle hover:border-brand-primary hover:bg-bg-secondary disabled:opacity-60 transition-all text-xs flex items-center justify-center gap-3 shadow-xs cursor-pointer"
          >
            <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="#4285F4"
                d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
              />
              <path
                fill="#34A853"
                d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
              />
              <path
                fill="#FBBC05"
                d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
              />
              <path
                fill="#EA4335"
                d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
              />
            </svg>
            <span>Continue with Google</span>
          </button>

          <div className="pt-4 border-t border-border-subtle text-center">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                window.location.hash = '#home';
              }}
              className="inline-flex items-center gap-1.5 text-xs text-text-secondary hover:text-brand-primary transition-colors font-semibold"
            >
              <ArrowLeft size={14} /> Back to Public Website
            </a>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-10 pb-16 px-4 relative z-20 bg-bg-secondary">
      <div className="container mx-auto max-w-7xl">
        <div className="flex flex-col lg:flex-row gap-8">

          {/* Admin Sidebar Navigation */}
          <div className="lg:w-64 shrink-0 space-y-4">
            <div className="p-6 rounded-3xl bg-bg-surface border border-border-subtle flex items-center justify-between shadow-sm">
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-brand-primary">
                  Admin Panel
                </span>
                <h3 className="text-base font-bold text-text-primary">ZK Rehab Sphere</h3>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={toggleTheme}
                  className="p-2 rounded-xl bg-bg-secondary border border-border-subtle text-text-secondary hover:text-brand-primary transition-all cursor-pointer"
                  title="Toggle Theme"
                >
                  {theme === 'dark' ? <Sun size={16} className="text-amber-400" /> : <Moon size={16} className="text-brand-primary" />}
                </button>
                <button
                  onClick={logout}
                  className="p-2 rounded-xl bg-bg-secondary border border-border-subtle text-text-secondary hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-500/10 transition-all cursor-pointer"
                  title="Logout"
                >
                  <LogOut size={16} />
                </button>
              </div>
            </div>

            <div className="p-2 rounded-3xl bg-bg-surface border border-border-subtle space-y-1 shadow-sm">
              {[
                { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={18} /> },
                { id: 'analytics', label: 'Analytics & Insights', icon: <BarChart2 size={18} /> },
                { id: 'experts', label: 'Doctors / Experts', icon: <UserCheck size={18} /> },
                { id: 'services', label: 'Services & Cards', icon: <SettingsIcon size={18} /> },
                { id: 'blogs', label: 'Articles & Blogs', icon: <FileText size={18} /> },
                { id: 'reviews', label: 'Review Moderation', icon: <Star size={18} /> },
                { id: 'gallery', label: 'Patient Gallery', icon: <ImageIcon size={18} /> },
                { id: 'media', label: 'Media Library', icon: <ImageIcon size={18} /> },
                { id: 'offers', label: 'Website Offers', icon: <Gift size={18} /> },
                { id: 'newsletter', label: 'Subscribers', icon: <Mail size={18} /> },
                { id: 'collaborations', label: 'Collaborations & Camps', icon: <Building2 size={18} /> },
                { id: 'settings', label: 'Site Settings', icon: <SettingsIcon size={18} /> },
              ].map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-bold transition-all cursor-pointer ${
                      isActive
                        ? 'bg-brand-primary text-brand-primary-text shadow-sm'
                        : 'text-text-secondary hover:text-brand-primary hover:bg-bg-secondary'
                    }`}
                  >
                    {tab.icon}
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                window.location.hash = '#home';
              }}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl bg-bg-surface border border-border-subtle text-xs font-bold text-text-primary hover:text-brand-primary hover:border-brand-primary transition-all shadow-xs"
            >
              <ArrowLeft size={14} /> View Public Website
            </a>
          </div>

          {/* Main Dashboard Content View */}
          <div className="flex-1">
            {activeTab === 'dashboard' && <DashboardHome />}
            {activeTab === 'analytics' && (
              <Suspense fallback={<div className="p-8 text-center text-brand-primary font-bold">Loading Analytics...</div>}>
                <AnalyticsDashboard />
              </Suspense>
            )}
            {activeTab === 'experts' && <ExpertManager />}
            {activeTab === 'services' && <ServiceManager />}
            {activeTab === 'blogs' && <BlogManager />}
            {activeTab === 'reviews' && <ReviewManager />}
            {activeTab === 'gallery' && <GalleryManager />}
            {activeTab === 'media' && <MediaLibrary />}
            {activeTab === 'offers' && <OfferManager />}
            {activeTab === 'newsletter' && <NewsletterManager />}
            {activeTab === 'collaborations' && (
              <AdminErrorBoundary>
                <AdminDashboard initialTab="collaborations" />
              </AdminErrorBoundary>
            )}
            {activeTab === 'settings' && <SiteSettingsEditor />}
          </div>

        </div>
      </div>
    </div>
  );
};
