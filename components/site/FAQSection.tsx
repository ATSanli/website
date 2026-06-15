'use client';

import { useState } from 'react';
import { faqs } from '@/data/faqs';

export default function FAQSection() {
  const [openId, setOpenId] = useState<number | null>(null);

  return (
    <section className="section">
      <div className="container-max">
        <div className="section-header">
          <h2 className="text-primary">Frequently Asked Questions</h2>
          <p>Everything you need to know about our services</p>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.slice(0, 6).map((faq) => (
            <div
              key={faq.id}
              className="bg-white rounded-xl shadow-md overflow-hidden transition-all duration-300"
            >
              <button
                onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
                className="w-full px-6 py-4 flex items-center justify-between hover:bg-background transition-colors"
              >
                <h3 className="text-lg font-bold text-primary text-left">{faq.question}</h3>
                <span
                  className={`text-2xl text-accent transition-transform duration-300 ${
                    openId === faq.id ? 'rotate-180' : ''
                  }`}
                >
                  ✕
                </span>
              </button>

              {openId === faq.id && (
                <div className="px-6 pb-4 border-t border-border">
                  <p className="text-muted leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-muted mb-4">Still have questions?</p>
          <a href="/faq" className="inline-block btn btn-secondary">
            See All FAQs
          </a>
        </div>
      </div>
    </section>
  );
}
