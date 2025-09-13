'use client';

import { motion } from 'framer-motion';
import { useTranslation } from 'next-i18next';
import { Brain, Zap, Target, Shield, Users, Award } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const features = [
  {
    icon: Brain,
    key: 'ai',
    gradient: 'from-blue-500 to-cyan-500'
  },
  {
    icon: Zap,
    key: 'speed',
    gradient: 'from-yellow-500 to-orange-500'
  },
  {
    icon: Target,
    key: 'precision',
    gradient: 'from-green-500 to-emerald-500'
  },
  {
    icon: Shield,
    key: 'security',
    gradient: 'from-purple-500 to-pink-500'
  },
  {
    icon: Users,
    key: 'support',
    gradient: 'from-indigo-500 to-blue-500'
  },
  {
    icon: Award,
    key: 'quality',
    gradient: 'from-red-500 to-rose-500'
  }
];

export function FeaturesSection() {
  const { t } = useTranslation('common');

  return (
    <section className="py-16 lg:py-24">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center space-y-4 mb-12"
        >
          <h2 className="text-3xl lg:text-4xl font-bold">
            {t('features.title')}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover why thousands of dental professionals trust our platform for accurate, fast, and reliable diagnoses.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.key}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full border-0 shadow-sm hover:shadow-lg transition-all duration-300 group">
                  <CardHeader className="text-center">
                    <div className={`w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <CardTitle className="text-xl">
                      {t(`features.${feature.key}.title`)}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-center text-base">
                      {t(`features.${feature.key}.description`)}
                    </CardDescription>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}