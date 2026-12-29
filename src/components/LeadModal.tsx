import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { LEAD_MODAL_CONTENT } from '../data/siteContent';

interface LeadModalProps {
  open: boolean;
  mode: 'demo' | 'diagnosis';
  presetIndustry?: string;
  onClose: () => void;
}

interface FormState {
  name: string;
  company: string;
  contact: string;
  industry: string;
  brandNote: string;
}

interface FormErrors {
  name?: string;
  company?: string;
  contact?: string;
}

const PHONE_OR_EMAIL_RE = /^(1[3-9]\d{9}|[^\s@]+@[^\s@]+\.[^\s@]+)$/;

export function LeadModal({
  open,
  mode,
  presetIndustry,
  onClose,
}: LeadModalProps) {
  const [form, setForm] = useState<FormState>({
    name: '',
    company: '',
    contact: '',
    industry: LEAD_MODAL_CONTENT.industries[0],
    brandNote: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (open) {
      setSubmitted(false);
      setErrors({});
      if (presetIndustry && LEAD_MODAL_CONTENT.industries.includes(presetIndustry)) {
        setForm((prev) => ({ ...prev, industry: presetIndustry }));
      }
    }
  }, [open, presetIndustry, mode]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (!form.name.trim()) {
      nextErrors.name = '请输入您的姓名';
    }
    if (!form.company.trim()) {
      nextErrors.company = '请输入公司或品牌名称';
    }
    const trimmedContact = form.contact.trim();
    if (!trimmedContact) {
      nextErrors.contact = '请输入手机号或工作邮箱';
    } else if (!PHONE_OR_EMAIL_RE.test(trimmedContact)) {
      nextErrors.contact = '请输入有效的 11 位手机号或邮箱地址';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  const title =
    mode === 'diagnosis'
      ? LEAD_MODAL_CONTENT.diagnosisTitle
      : LEAD_MODAL_CONTENT.demoTitle;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1F3A]/55 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lead-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="relative w-full max-w-lg rounded-2xl border border-slate-200/90 bg-white p-6 shadow-[0_24px_64px_rgba(11,31,58,0.28)] sm:p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="关闭弹窗"
          className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-100 hover:text-[#0B1F3A] cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        {!submitted ? (
          <>
            <div className="pr-8">
              <div className="text-[12px] font-semibold text-[#1D4ED8]">
                {mode === 'diagnosis' ? '免费基准诊断' : '一对一演示'}
              </div>
              <h3
                id="lead-modal-title"
                className="mt-1.5 text-[22px] font-bold text-[#0B1F3A]"
              >
                {title}
              </h3>
              <p className="mt-2 text-[14px] leading-[1.65] text-slate-600">
                {LEAD_MODAL_CONTENT.subtitle}
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="lead-name"
                    className="mb-1.5 block text-[13px] font-semibold text-[#0B1F3A]"
                  >
                    姓名 <span className="text-[#C8102E]">*</span>
                  </label>
                  <input
                    id="lead-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, name: e.target.value }));
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder="例如：张先生"
                    className={`h-11 w-full rounded-lg border px-3.5 text-[14px] text-[#0B1F3A] outline-none transition-colors ${
                      errors.name
                        ? 'border-[#C8102E] bg-[#C8102E]/[0.03]'
                        : 'border-slate-300 focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/15'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1 text-[12px] text-[#C8102E]">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="lead-company"
                    className="mb-1.5 block text-[13px] font-semibold text-[#0B1F3A]"
                  >
                    公司 / 品牌名称 <span className="text-[#C8102E]">*</span>
                  </label>
                  <input
                    id="lead-company"
                    type="text"
                    value={form.company}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, company: e.target.value }));
                      if (errors.company)
                        setErrors((prev) => ({ ...prev, company: undefined }));
                    }}
                    placeholder="请输入企业或品牌全称"
                    className={`h-11 w-full rounded-lg border px-3.5 text-[14px] text-[#0B1F3A] outline-none transition-colors ${
                      errors.company
                        ? 'border-[#C8102E] bg-[#C8102E]/[0.03]'
                        : 'border-slate-300 focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/15'
                    }`}
                  />
                  {errors.company && (
                    <p className="mt-1 text-[12px] text-[#C8102E]">{errors.company}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="lead-contact"
                    className="mb-1.5 block text-[13px] font-semibold text-[#0B1F3A]"
                  >
                    手机号 / 工作邮箱 <span className="text-[#C8102E]">*</span>
                  </label>
                  <input
                    id="lead-contact"
                    type="text"
                    value={form.contact}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, contact: e.target.value }));
                      if (errors.contact)
                        setErrors((prev) => ({ ...prev, contact: undefined }));
                    }}
                    placeholder="138XXXXXXXX 或邮箱"
                    className={`h-11 w-full rounded-lg border px-3.5 text-[14px] text-[#0B1F3A] outline-none transition-colors ${
                      errors.contact
                        ? 'border-[#C8102E] bg-[#C8102E]/[0.03]'
                        : 'border-slate-300 focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/15'
                    }`}
                  />
                  {errors.contact && (
                    <p className="mt-1 text-[12px] text-[#C8102E]">{errors.contact}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="lead-industry"
                    className="mb-1.5 block text-[13px] font-semibold text-[#0B1F3A]"
                  >
                    所属行业
                  </label>
                  <select
                    id="lead-industry"
                    value={form.industry}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, industry: e.target.value }))
                    }
                    className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-[14px] text-[#0B1F3A] outline-none transition-colors focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/15"
                  >
                    {LEAD_MODAL_CONTENT.industries.map((ind) => (
                      <option key={ind} value={ind}>
                        {ind}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="lead-note"
                  className="mb-1.5 block text-[13px] font-semibold text-[#0B1F3A]"
                >
                  重点关注问题或核心竞品（选填）
                </label>
                <textarea
                  id="lead-note"
                  rows={2}
                  value={form.brandNote}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, brandNote: e.target.value }))
                  }
                  placeholder="例如：希望诊断品牌在 DeepSeek 与豆包中的推荐情况"
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-[14px] text-[#0B1F3A] outline-none transition-colors focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/15"
                />
              </div>

              <button
                type="submit"
                className="mt-2 inline-flex h-12 w-full items-center justify-center rounded-xl bg-gradient-to-r from-[#0B1F3A] to-[#1D4ED8] px-6 text-[15px] font-semibold text-white shadow-[0_8px_20px_rgba(29,78,216,0.25)] transition-all hover:brightness-110 cursor-pointer"
              >
                {LEAD_MODAL_CONTENT.submitLabel}
              </button>
              <p className="text-center text-[11px] text-slate-500">
                前端演示表单 · 后续可对接企业 CRM / 飞书 / 钉钉留资接口
              </p>
            </form>
          </>
        ) : (
          <div className="py-6 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#059669]/10 text-[#059669]">
              <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
            </div>
            <h3
              id="lead-modal-title"
              className="mt-5 text-[21px] font-bold text-[#0B1F3A]"
            >
              {LEAD_MODAL_CONTENT.successTitle}
            </h3>
            <p className="mt-3 text-[14px] leading-[1.7] text-slate-600">
              {LEAD_MODAL_CONTENT.successMessage}
            </p>
            <div className="mt-5 rounded-xl bg-[#F6F8FB] p-4 text-left text-[13px] text-slate-700 space-y-1">
              <div>
                <span className="text-slate-500">联系人：</span>
                {form.name}（{form.company}）
              </div>
              <div>
                <span className="text-slate-500">联系方式：</span>
                {form.contact}
              </div>
              <div>
                <span className="text-slate-500">行业分类：</span>
                {form.industry}
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 inline-flex h-11 items-center justify-center rounded-xl bg-[#0B1F3A] px-8 text-[14px] font-semibold text-white transition-colors hover:bg-[#132F55] cursor-pointer"
            >
              返回官网
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
