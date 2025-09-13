import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { GetStaticProps } from 'next';
import { useTranslation } from 'next-i18next';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Star, Quote, ArrowRight, Users, TrendingUp, Clock } from 'lucide-react';

export default function UseCasesPage() {
  const { t } = useTranslation('common');

  const useCases = [
    {
      title: 'General Practice',
      description: 'Enhance routine checkups with AI-powered screening',
      image: 'https://images.pexels.com/photos/3845810/pexels-photo-3845810.jpeg?auto=compress&cs=tinysrgb&w=600',
      benefits: ['Early detection', 'Improved accuracy', 'Patient confidence'],
      stats: { accuracy: '99.2%', timeReduction: '75%', satisfaction: '94%' }
    },
    {
      title: 'Orthodontics',
      description: 'Precise treatment planning and progress monitoring',
      image: 'https://images.pexels.com/photos/6812540/pexels-photo-6812540.jpeg?auto=compress&cs=tinysrgb&w=600',
      benefits: ['Treatment optimization', 'Progress tracking', 'Better outcomes'],
      stats: { accuracy: '98.8%', timeReduction: '60%', satisfaction: '96%' }
    },
    {
      title: 'Oral Surgery',
      description: 'Pre-surgical planning and risk assessment',
      image: 'https://images.pexels.com/photos/3845623/pexels-photo-3845623.jpeg?auto=compress&cs=tinysrgb&w=600',
      benefits: ['Risk reduction', 'Surgical precision', 'Faster recovery'],
      stats: { accuracy: '99.5%', timeReduction: '45%', satisfaction: '98%' }
    }
  ];

  const testimonials = [
    {
      name: 'Dr. Maria Rodriguez',
      specialty: 'General Dentistry',
      location: 'Santiago, Chile',
      rating: 5,
      text: 'DentalAI has transformed my practice. The accuracy is incredible and my patients love the detailed reports.',
      image: 'https://images.pexels.com/photos/5327580/pexels-photo-5327580.jpeg?auto=compress&cs=tinysrgb&w=150'
    },
    {
      name: 'Dr. James Wilson',
      specialty: 'Orthodontics',
      location: 'Miami, USA',
      rating: 5,
      text: 'The treatment planning features have improved my workflow significantly. Highly recommended!',
      image: 'https://images.pexels.com/photos/6812540/pexels-photo-6812540.jpeg?auto=compress&cs=tinysrgb&w=150'
    },
    {
      name: 'Dr. Ana Silva',
      specialty: 'Oral Surgery',
      location: 'São Paulo, Brazil',
      rating: 5,
      text: 'Pre-surgical planning has never been easier. The AI insights help me make better decisions.',
      image: 'https://images.pexels.com/photos/5327921/pexels-photo-5327921.jpeg?auto=compress&cs=tinysrgb&w=150'
    }
  ];

  const caseStudies = [
    {
      title: 'Dental Clinic Chain',
      subtitle: '50+ locations',
      challenge: 'Standardize diagnosis quality across multiple locations',
      solution: 'Implemented DentalAI across all clinics for consistent results',
      results: ['40% faster diagnosis', '25% increase in early detection', '95% staff satisfaction'],
      icon: Users
    },
    {
      title: 'University Dental School',
      subtitle: 'Teaching hospital',
      challenge: 'Train students with consistent, high-quality examples',
      solution: 'Integrated AI analysis into curriculum and clinical training',
      results: ['Enhanced learning outcomes', 'Improved student confidence', 'Better patient care'],
      icon: TrendingUp
    },
    {
      title: 'Emergency Dental Service',
      subtitle: '24/7 operations',
      challenge: 'Provide accurate diagnosis during off-hours',
      solution: 'AI-powered triage and diagnosis support',
      results: ['Reduced wait times', 'Improved triage accuracy', '24/7 diagnostic support'],
      icon: Clock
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
              Real-World Applications
            </Badge>
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">
              Use Cases & Success Stories
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Discover how dental professionals worldwide are using our AI platform to improve patient care and practice efficiency.
            </p>
          </div>
        </section>

        {/* Use Cases */}
        <section className="py-16 lg:py-24">
          <div className="container">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Clinical Applications</h2>
              <p className="text-lg text-muted-foreground">
                See how our AI adapts to different dental specialties
              </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              {useCases.map((useCase, index) => (
                <Card key={index} className="overflow-hidden">
                  <div className="aspect-video bg-muted">
                    <img 
                      src={useCase.image} 
                      alt={useCase.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <CardHeader>
                    <CardTitle>{useCase.title}</CardTitle>
                    <CardDescription>{useCase.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      {useCase.benefits.map((benefit, benefitIndex) => (
                        <div key={benefitIndex} className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-primary rounded-full" />
                          <span className="text-sm">{benefit}</span>
                        </div>
                      ))}
                    </div>
                    
                    <div className="grid grid-cols-3 gap-2 pt-4 border-t">
                      <div className="text-center">
                        <div className="font-bold text-primary">{useCase.stats.accuracy}</div>
                        <div className="text-xs text-muted-foreground">Accuracy</div>
                      </div>
                      <div className="text-center">
                        <div className="font-bold text-primary">{useCase.stats.timeReduction}</div>
                        <div className="text-xs text-muted-foreground">Time Saved</div>
                      </div>
                      <div className="text-center">
                        <div className="font-bold text-primary">{useCase.stats.satisfaction}</div>
                        <div className="text-xs text-muted-foreground">Satisfaction</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-16 lg:py-24 bg-muted/30">
          <div className="container">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">What Dentists Say</h2>
              <p className="text-lg text-muted-foreground">
                Hear from professionals who trust our platform
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <Card key={index} className="relative">
                  <CardHeader>
                    <div className="flex items-center gap-4">
                      <img 
                        src={testimonial.image} 
                        alt={testimonial.name}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                      <div>
                        <CardTitle className="text-lg">{testimonial.name}</CardTitle>
                        <CardDescription>{testimonial.specialty}</CardDescription>
                        <div className="text-xs text-muted-foreground">{testimonial.location}</div>
                      </div>
                    </div>
                    <div className="flex gap-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <Quote className="w-8 h-8 text-muted-foreground/20 mb-2" />
                    <p className="text-muted-foreground italic">"{testimonial.text}"</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Case Studies */}
        <section className="py-16 lg:py-24">
          <div className="container">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Case Studies</h2>
              <p className="text-lg text-muted-foreground">
                Real implementations, measurable results
              </p>
            </div>

            <div className="space-y-8">
              {caseStudies.map((study, index) => {
                const Icon = study.icon;
                return (
                  <Card key={index} className="overflow-hidden">
                    <div className="grid lg:grid-cols-3 gap-6 p-6">
                      <div className="space-y-4">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                            <Icon className="w-6 h-6 text-primary" />
                          </div>
                          <div>
                            <h3 className="text-xl font-semibold">{study.title}</h3>
                            <p className="text-sm text-muted-foreground">{study.subtitle}</p>
                          </div>
                        </div>
                        <div>
                          <h4 className="font-medium mb-2">Challenge</h4>
                          <p className="text-sm text-muted-foreground">{study.challenge}</p>
                        </div>
                      </div>
                      
                      <div>
                        <h4 className="font-medium mb-2">Solution</h4>
                        <p className="text-sm text-muted-foreground mb-4">{study.solution}</p>
                      </div>
                      
                      <div>
                        <h4 className="font-medium mb-2">Results</h4>
                        <ul className="space-y-1">
                          {study.results.map((result, resultIndex) => (
                            <li key={resultIndex} className="text-sm text-muted-foreground flex items-center gap-2">
                              <div className="w-1.5 h-1.5 bg-green-500 rounded-full" />
                              {result}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 lg:py-24 bg-primary text-primary-foreground">
          <div className="container text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to Transform Your Practice?</h2>
            <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
              Join thousands of dental professionals who trust our AI platform for accurate, fast diagnoses.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" className="gap-2">
                Start Free Trial
                <ArrowRight className="w-4 h-4" />
              </Button>
              <Button size="lg" variant="outline" className="gap-2 bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
                Schedule Demo
              </Button>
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