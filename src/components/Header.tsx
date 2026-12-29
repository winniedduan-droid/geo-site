import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS, SITE_META } from '../data/siteContent';

interface HeaderProps {
  onNavigateSection: (href: string) => void;
}

export function Header({ onNavigateSection }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    onNavigateSection(href);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-md border-b border-slate-200/80 shadow-[0_1px_12px_rgba(11,31,58,0.05)]'
          : 'bg-white/95 backdrop-blur-sm border-b border-slate-200/60'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-6 lg:px-8">
        {/* 左侧：品牌 Logo + 主副标题 */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('#home');
          }}
          className="flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] rounded-md"
        >
          <div className="flex flex-col leading-none">
            <span className="text-[17px] font-bold tracking-tight text-[#0B1F3A] whitespace-nowrap">
              {SITE_META.brandName}
            </span>
            <span className="mt-0.5 text-[11px] font-medium tracking-wide text-slate-500 whitespace-nowrap">
              {SITE_META.brandSubtitle}
            </span>
          </div>
        </a>

        {/* 中间：单行主导航链接 */}
        <nav aria-label="主导航" className="hidden lg:flex items-center gap-7">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.href);
              }}
              className="relative py-1 text-[14px] font-medium text-slate-600 transition-colors hover:text-[#0B1F3A] whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#1D4ED8] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-none focus-visible:text-[#1D4ED8]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* 移动端菜单按钮 */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? '关闭菜单' : '打开菜单'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-[#0B1F3A] lg:hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* 移动端折叠菜单 */}
      {mobileOpen && (
        <div className="border-t border-slate-200/80 bg-white lg:hidden">
          <nav aria-label="移动端导航" className="mx-auto flex max-w-7xl flex-col px-5 py-4">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className="flex min-h-[44px] items-center border-b border-slate-100 text-[15px] font-medium text-slate-700 hover:text-[#1D4ED8]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
