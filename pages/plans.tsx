import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { GetStaticProps } from 'next';
import { useTranslation } from 'next-i18next';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { PlansSection } from '@/components/sections/PlansSection';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Check, Star, Zap, Shield, Headphones } from 'lucide-react';
import { createCheckoutSession, plans } from '@/lib/payment';
import { useState } from 'react';

export default function PlansPage() {
  const { t } = useTranslation('common');
  const [loading, setLoading] = useState<string | null>(null);

  const handlePurchase = async (planId: string) => {
    setLoading(planId);
    try {
      await createCheckoutSession(planId);
    } catch (error) {
      console.error('Purchase error:', error);
      alert('Error processing purchase. Please try again.');
    } finally {
      setLoading(null);
    }
  };

  const features = [
    {
      icon: Zap,
      title: 'Lightning Fast',
      description: 'Get results in under 30 seconds'
    },
    {
      icon: Shield,
      title: 'HIPAA Compliant',
      description: 'Your data is secure and protected'
    },
    {
      icon: Headphones,
      title: '24/7 Support',
      description: 'Expert support when you need it'
    }
  ];

  return (
    <>
      <Header />
      <main className="min-h-screen">
        {/* Hero Section */}
        <section className="py-16 lg:py-24 bg-gradient-to-br from-blue-50 to-indigo-50">
          <div className="container text-center">
            <Badge variant="secondary" className="mb-4">
              Special Launch Pricing
            </Badge>
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">
              {t('plans.title')}
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              {t('plans.subtitle')}
            </p>
          </div>
        </section>

        {/* Features */}
        <section className="py-16 border-b">
          <div className="container">
            <div className="grid md:grid-cols-3 gap-8">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div key={index} className="text-center">
                    <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <Icon className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Plans Section */}
        <section className="py-16 lg:py-24">
          <div className="container">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">
                Choose Your Plan
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Select the perfect plan for your practice size and needs
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {plans.map((plan, index) => (
                <Card key={plan.id} className={`h-full relative ${plan.id === 'professional' ? 'border-primary shadow-lg scale-105' : ''}`}>
                  {plan.id === 'professional' && (
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                      <div className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1">
                        <Star className="w-3 h-3" />
                        Most Popular
                      </div>
                    </div>
                  )}
                  
                  <CardHeader className="text-center pb-2">
                    <CardTitle className="text-2xl">{plan.name}</CardTitle>
                    <div className="space-y-1">
                      <div className="text-4xl font-bold">
                        {plan.price === 999 ? 'Custom' : `$${plan.price}`}
                      </div>
                      <CardDescription>
                        {plan.credits === -1 ? 'Unlimited credits' : `${plan.credits} credits`}
                      </CardDescription>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    <ul className="space-y-2">
                      {plan.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center gap-2">
                          <Check className="w-4 h-4 text-primary flex-shrink-0" />
                          <span className="text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    
                    <Button 
                      className="w-full" 
                      variant={plan.id === 'professional' ? 'default' : 'outline'}
                      onClick={() => handlePurchase(plan.id)}
                      disabled={loading === plan.id}
                    >
                      {loading === plan.id ? 'Processing...' : 
                       plan.id === 'enterprise' ? 'Contact Sales' : 'Get Started'}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* FAQ Section */}
            <div className="mt-16 text-center">
              <h3 className="text-2xl font-bold mb-8">Frequently Asked Questions</h3>
              <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto text-left">
                <div>
                  <h4 className="font-semibold mb-2">How do credits work?</h4>
                  <p className="text-muted-foreground text-sm">Each diagnosis uses one credit. Credits never expire and can be used for any type of analysis.</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Can I upgrade my plan?</h4>
                  <p className="text-muted-foreground text-sm">Yes, you can upgrade at any time. Unused credits will carry over to your new plan.</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Is there a free trial?</h4>
                  <p className="text-muted-foreground text-sm">New users get 5 free credits to try our platform before purchasing a plan.</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">What payment methods do you accept?</h4>
                  <p className="text-muted-foreground text-sm">We accept all major credit cards, PayPal, and Webpay for Chilean customers.</p>
                </div>
              </div>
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