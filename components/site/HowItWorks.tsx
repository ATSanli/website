'use client';

import { howItWorks } from '@/data/services';

export default function HowItWorks() {
  return (
    <section className="section">
      <div className="container-max">
        <div className="section-header">
          <h2 className="text-primary">How It Works</h2>
          <p>Four simple steps to your perfect window treatments</p>
        </div>

        {/* Desktop Timeline */}
        <div className="hidden md:block">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute top-8 left-0 right-0 h-1 bg-gradient-to-r from-primary via-accent to-primary" />

            {/* Steps */}
            <div className="grid grid-cols-4 gap-6">
              {howItWorks.map((step, index) => (
                <div key={step.step} className="relative">
                  {/* Circle */}
                  <div className="flex justify-center mb-6">
                    <div className="w-16 h-16 rounded-full bg-white border-4 border-primary flex items-center justify-center relative z-10">
                      <span className="text-3xl">{step.icon}</span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="text-center">
                    <h3 className="text-lg font-bold text-primary mb-2">
                      Step {step.step}: {step.title}
                    </h3>
                    <p className="text-muted text-sm">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile Stacked */}
        <div className="md:hidden space-y-6">
          {howItWorks.map((step) => (
            <div key={step.step} className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary text-white font-bold">
                  {step.step}
                </div>
              </div>
              <div>
                <h3 className="text-lg font-bold text-primary mb-1">{step.title}</h3>
                <p className="text-muted text-sm">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
