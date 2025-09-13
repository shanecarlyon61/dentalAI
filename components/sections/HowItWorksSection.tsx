'use client';

import { motion } from 'framer-motion';
import { useTranslation } from 'next-i18next';
import { Upload, Cpu, FileText } from 'lucide-react';

const steps = [
  {
    icon: Upload,
    key: 'step1',
    color: 'text-blue-500',
    bg: 'bg-blue-50'
  },
  {
    icon: Cpu,
    key: 'step2',
    color: 'text-purple-500',
    bg: 'bg-purple-50'
  },
  {
    icon: FileText,
    key: 'step3',
    color: 'text-green-500',
    bg: 'bg-green-50'
  }
];

export function HowItWorksSection() {
  const { t } = useTranslation('common');

  return (
    <section className="py-16 lg:py-24 bg-muted/30">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center space-y-4 mb-12"
        >
          <h2 className="text-3xl lg:text-4xl font-bold">
            {t('howItWorks.title')}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Get started with our AI-powered diagnosis in just three simple steps
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 relative">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.key}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="text-center relative"
              >
                {/* Connection Line */}
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-12 left-1/2 w-full h-0.5 bg-gradient-to-r from-muted-foreground/20 to-muted-foreground/20 z-0">
                    <motion.div
                      initial={{ width: '0%' }}
                      whileInView={{ width: '100%' }}
                      transition={{ duration: 1, delay: (index + 1) * 0.5 }}
                      className="h-full bg-primary"
                    />
                  </div>
                )}

                <div className={`w-24 h-24 mx-auto rounded-full ${step.bg} flex items-center justify-center mb-6 relative z-10`}>
                  <Icon className={`w-10 h-10 ${step.color}`} />
                </div>
                
                <div className="space-y-2">
                  <h3 className="text-xl font-semibold">
                    {t(`howItWorks.${step.key}.title`)}
                  </h3>
                  <p className="text-muted-foreground">
                    {t(`howItWorks.${step.key}.description`)}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}