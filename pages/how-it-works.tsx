import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { GetStaticProps } from 'next';
import { useTranslation } from 'next-i18next';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { HowItWorksSection } from '@/components/sections/HowItWorksSection';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Upload, Cpu, FileText, CheckCircle } from 'lucide-react';

export default function HowItWorksPage() {
  const { t } = useTranslation('common');

  const detailedSteps = [
    {
      icon: Upload,
      title: t('howItWorks.step1.title'),
      description: t('howItWorks.step1.description'),
      details: [
        'Support for X-rays, intraoral images, and panoramic scans',
        'Drag & drop interface for easy upload',
        'DICOM format compatibility',
        'Secure encrypted file transfer'
      ]
    },
    {
      icon: Cpu,
      title: t('howItWorks.step2.title'),
      description: t('howItWorks.step2.description'),
      details: [
        'Advanced machine learning algorithms',
        'Real-time processing in seconds',
        'Pattern recognition for 50+ conditions',
        '99.7% accuracy rate validated by specialists'
      ]
    },
    {
      icon: FileText,
      title: t('howItWorks.step3.title'),
      description: t('howItWorks.step3.description'),
      details: [
        'Comprehensive diagnostic reports',
        'Treatment recommendations',
        'Downloadable PDF format',
        'Integration with practice management systems'
      ]
    }
  ];

  return (
    <>
      <Header />
      <main className="min-h-screen">
        {/* Hero Section */}
        <section className="py-16 lg:py-24 bg-gradient-to-br from-blue-50 to-indigo-50">
          <div className="container text-center">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">
              {t('howItWorks.title')}
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Discover how our AI-powered platform revolutionizes dental diagnosis with cutting-edge technology and seamless workflow integration.
            </p>
          </div>
        </section>

        {/* Main How It Works Section */}
        <HowItWorksSection />

        {/* Detailed Steps */}
        <section className="py-16 lg:py-24">
          <div className="container">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Detailed Process</h2>
              <p className="text-lg text-muted-foreground">
                Learn more about each step in our diagnostic workflow
              </p>
            </div>

            <div className="space-y-12">
              {detailedSteps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <div key={index} className={`grid lg:grid-cols-2 gap-8 items-center ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}>
                    <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                      <Card className="h-full">
                        <CardHeader>
                          <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-4">
                            <Icon className="w-8 h-8 text-primary" />
                          </div>
                          <CardTitle className="text-2xl">{step.title}</CardTitle>
                          <CardDescription className="text-base">
                            {step.description}
                          </CardDescription>
                        </CardHeader>
                        <CardContent>
                          <ul className="space-y-3">
                            {step.details.map((detail, detailIndex) => (
                              <li key={detailIndex} className="flex items-start gap-3">
                                <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                                <span className="text-muted-foreground">{detail}</span>
                              </li>
                            ))}
                          </ul>
                        </CardContent>
                      </Card>
                    </div>
                    <div className={`bg-muted/30 rounded-2xl p-8 flex items-center justify-center min-h-[300px] ${index % 2 === 1 ? 'lg:col-start-1' : ''}`}>
                      <div className="text-center text-muted-foreground">
                        <Icon className="w-24 h-24 mx-auto mb-4 opacity-20" />
                        <p>Visual demonstration placeholder</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

export const getStaticProps: GetStaticProps = async ({ locale }) => {
  return {
    props: {
      ...(await serverSideTranslations(locale ?? 'es', ['common'])),
    },
  };
};