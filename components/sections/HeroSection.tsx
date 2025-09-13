'use client';

import { motion } from 'framer-motion';
import { useTranslation } from 'next-i18next';
import { Button } from '@/components/ui/button';
import { ArrowRight, Play } from 'lucide-react';
import Link from 'next/link';
import dynamic from 'next/dynamic';

const DentalHero3D = dynamic(() => import('@/components/3d/DentalHero3D'), {
  ssr: false,
  loading: () => <div className="w-full h-[600px] bg-gradient-to-br from-blue-50 to-indigo-100 rounded-lg animate-pulse" />
});

export function HeroSection() {
  const { t } = useTranslation('common');

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-indigo-50 to-cyan-50">
      <div className="container grid lg:grid-cols-2 gap-12 py-12 lg:py-24 items-center">
        {/* Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="space-y-6"
        >
          <div className="space-y-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="inline-flex items-center gap-2 bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium"
            >
              ✨ AI-Powered Diagnosis
            </motion.div>
            
            <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
              {t('hero.title')}
            </h1>
            
            <p className="text-lg text-muted-foreground max-w-md">
              {t('hero.subtitle')}
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Button asChild size="lg" className="gap-2">
              <Link href="/plans">
                {t('hero.cta')}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
            
            <Button variant="outline" size="lg" className="gap-2">
              <Play className="w-4 h-4" />
              {t('hero.learnMore')}
            </Button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="grid grid-cols-3 gap-4 pt-8"
          >
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">99.7%</div>
              <div className="text-sm text-muted-foreground">Accuracy</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">10K+</div>
              <div className="text-sm text-muted-foreground">Dentists</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">1M+</div>
              <div className="text-sm text-muted-foreground">Diagnoses</div>
            </div>
          </motion.div>
        </motion.div>

        {/* 3D Hero */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 1, ease: 'easeOut' }}
          className="relative"
        >
          <DentalHero3D />
        </motion.div>
      </div>
    </section>
  );
}