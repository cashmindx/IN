import { Info, Clock, BarChart, ShieldCheck, Phone, PhoneOff, Star } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Check } from 'lucide-react';
import Image from 'next/image';

const plans = [
  {
    name: 'Quick Consult',
    price: 'FREE',
    priceDetail: '(One-time)',
    description: 'One-time only - Experience our value',
    features: [
      '15-minute consultation',
      'One 15-minute consultation',
      'No commitment required',
      'Perfect introduction to our service',
    ],
    buttonText: 'Start Free Consultation',
    buttonVariant: 'secondary',
    bgColor: 'bg-green-500/10',
    textColor: 'text-green-400',
    buttonColor: 'bg-green-500 hover:bg-green-600',
  },
  {
    name: 'Starter Plan',
    price: '$10',
    priceDetail: '/week',
    description: 'Perfect for solopreneurs or side hustlers',
    features: [
      '15-minute consultation',
      'One 15-minute consultation per week',
      'Email follow-up summary',
      'Quick guidance for busy entrepreneurs',
    ],
    buttonText: 'Select Starter Plan',
    buttonVariant: 'outline',
  },
  {
    name: 'Professional Plan',
    price: '$25',
    priceDetail: '/week',
    description: 'Ideal for growing businesses & freelancers',
    features: [
      '30-minute consultation',
      'One 30-minute consultation per week',
      'Priority email support',
      'Access to curated business templates',
      'Strategic guidance for growth',
    ],
    buttonText: 'Select Professional Plan',
    buttonVariant: 'default',
    popular: true,
  },
  {
    name: 'Enterprise Plan',
    price: '$99',
    priceDetail: '/week',
    description: 'For startups, agencies & teams',
    features: [
      '60-minute consultation',
      'One 60-minute consultation per week',
      'Dedicated support channel',
      'Strategic roadmap creation',
      'Optional AI workflow reviews',
      'Deep strategic input',
    ],
    buttonText: 'Select Enterprise Plan',
    buttonVariant: 'outline',
  },
];

const features = [
  {
    icon: <Info className="w-8 h-8 text-primary" />,
    title: 'AI-Powered Insights',
    description: 'Advanced algorithms analyze your business for optimal strategies',
  },
  {
    icon: <Clock className="w-8 h-8 text-primary" />,
    title: '24/7 Availability',
    description: 'Get expert consultation whenever you need it, day or night',
  },
  {
    icon: <BarChart className="w-8 h-8 text-primary" />,
    title: 'Proven Results',
    description: 'Strategies backed by data and successful case studies',
  },
  {
    icon: <ShieldCheck className="w-8 h-8 text-primary" />,
    title: 'Secure & Private',
    description: 'Your business information is protected with enterprise-grade security',
  },
];

export default function Home() {
  return (
    <div className="bg-background text-foreground min-h-screen">
      <main className="container mx-auto px-4 py-12 sm:py-24">
        {/* InflowCash Logo */}
        <section className="text-center mb-16">
          <Image
            src="/inflowcash.jpg"
            alt="InFlowCash Logo"
            width={400}
            height={400}
            className="mx-auto rounded-lg shadow-lg"
            priority
          />
        </section>

        {/* Meet Natalie Section */}
        <section className="mb-24">
          <Card className="max-w-4xl mx-auto bg-card/50 border-border/50">
            <CardContent className="p-8">
              <p className="text-center text-accent mb-8 max-w-2xl mx-auto">
                Connect with Natalie, your dedicated AI business strategist, for personalized consultation on business growth, strategies, and success planning.
              </p>
              <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="flex-shrink-0">
                  <Image
                    src="/natalie.jpg"
                    alt="Portrait of Natalie Sterling"
                    width={150}
                    height={150}
                    className="rounded-lg object-cover"
                    data-ai-hint="woman portrait"
                  />
                </div>
                <div className="flex-grow">
                  <h3 className="text-2xl font-bold text-primary mb-2">Meet Natalie</h3>
                  <p className="text-muted-foreground mb-4">
                    Expert AI Business Strategist with deep knowledge in business development, market analysis, and growth strategies. Available 24/7 for personalized consultation.
                  </p>
                  <div className="flex items-center gap-6 text-sm">
                    <div className="flex items-center gap-2">
                      <span className="relative flex h-3 w-3">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                      </span>
                      <span className="text-green-400">Available Now</span>
                    </div>
                    <div className="flex items-center gap-2 text-amber-400">
                      <Star className="w-4 h-4" />
                      <span>Expert Level</span>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col md:flex-row gap-4 w-full md:w-auto">
                  <Button size="lg" className="w-full md:w-auto">
                    <Phone className="mr-2" />
                    Call Natalie
                  </Button>
                  <Button size="lg" variant="destructive" className="w-full md:w-auto bg-red-800/50 border border-red-500/50 hover:bg-red-800/80">
                    <PhoneOff className="mr-2" />
                    End Call
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Consultation Plans Section */}
        <section className="mb-24">
          <h2 className="text-3xl font-bold text-center mb-4">Consultation Plans</h2>
          <p className="text-accent text-center mb-12">Choose the perfect plan for your business consultation needs</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {plans.map((plan) => (
              <Card key={plan.name} className={`flex flex-col bg-card/50 border-border/50 ${plan.popular ? 'border-primary shadow-lg shadow-primary/20' : ''}`}>
                 {plan.popular && (
                  <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground">MOST POPULAR</Badge>
                )}
                <CardHeader className="text-center">
                  <CardTitle className="text-xl font-bold mb-2">{plan.name}</CardTitle>
                  <p className="text-4xl font-bold text-foreground">
                    {plan.price}
                    <span className="text-lg font-normal text-muted-foreground ml-1">{plan.priceDetail}</span>
                  </p>
                  <CardDescription>{plan.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow">
                  <ul className="space-y-3 text-muted-foreground">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-3">
                        <Check className={`w-5 h-5 ${plan.textColor || 'text-primary'}`} />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <div className="p-6 pt-0 mt-auto">
                  <Button className={`w-full ${plan.buttonColor}`} variant={plan.buttonVariant}>
                    {plan.buttonText}
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Why Choose InFlowCash Section */}
        <section>
          <h2 className="text-3xl font-bold text-center mb-4">Why Choose InFlowCash</h2>
          <p className="text-accent text-center mb-12">Advanced AI-powered business consultation with proven strategies</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature) => (
              <Card key={feature.title} className="text-center bg-card/50 border-border/50">
                <CardHeader>
                  <div className="flex justify-center mb-4">{feature.icon}</div>
                  <CardTitle>{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
