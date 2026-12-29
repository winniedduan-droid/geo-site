import { ArrowUpRight, Mail, Phone } from 'lucide-react';
import { FOOTER_CONTENT, SITE_META } from '../data/siteContent';

interface FooterProps {
  onOpenLeadModal: (mode: 'demo' | 'diagnosis') => void;
}

export function Footer({ onOpenLeadModal }: FooterProps) {
  return (
    <footer className="bg-[#0B1F3A] text-slate-300">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* 品牌与简介 */}
          <div className="lg:col-span-5">
            <div className="flex items-center">
              <div className="flex flex-col leading-none">
                <span className="text-[17px] font-bold text-white tracking-tight">
                  {SITE_META.brandName}
                </span>
                <span className="mt-0.5 text-[11px] font-medium text-slate-400">
                  {SITE_META.brandSubtitle}
                </span>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-[14px] leading-[1.7] text-slate-400">
              {FOOTER_CONTENT.description}
            </p>
          </div>

          {/* 快捷入口 */}
          <div className="lg:col-span-3">
            <div className="text-[14px] font-semibold text-white">子页面入口</div>
            <ul className="mt-4 space-y-2.5 text-[14px]">
              {FOOTER_CONTENT.portalLinks.map((link) => (
                <li key={link.label}>
                  {link.external ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-slate-300 transition-colors hover:text-white"
                    >
                      {link.label}
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() =>
                        onOpenLeadModal(
                          link.label.includes('诊断') ? 'diagnosis' : 'demo'
                        )
                      }
                      className="text-slate-400 transition-colors hover:text-white cursor-pointer"
                    >
                      {link.label}
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* 商务合作与联系 */}
          <div className="lg:col-span-4">
            <div className="text-[14px] font-semibold text-white">商务合作与联系</div>
            <ul className="mt-4 space-y-3 text-[14px] text-slate-300">
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                <span className="text-slate-400">{FOOTER_CONTENT.contact.phoneLabel}</span>
                <a
                  href={`tel:${FOOTER_CONTENT.contact.phone}`}
                  className="font-mono text-white transition-colors hover:text-[#93C5FD]"
                >
                  {FOOTER_CONTENT.contact.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                <span className="text-slate-400">{FOOTER_CONTENT.contact.emailLabel}</span>
                <a
                  href={`mailto:${FOOTER_CONTENT.contact.email}`}
                  className="text-white transition-colors hover:text-[#93C5FD]"
                >
                  {FOOTER_CONTENT.contact.email}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
