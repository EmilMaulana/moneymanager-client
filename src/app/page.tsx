import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, Wallet, TrendingUp, ShieldCheck, CreditCard } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Navigation */}
      <header className="px-4 lg:px-6 h-20 flex items-center border-b bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <Link className="flex items-center justify-center gap-2" href="#">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">$</span>
          </div>
          <span className="font-bold text-xl tracking-tighter">MoneyManager</span>
        </Link>
        <nav className="ml-auto flex gap-4 sm:gap-6">
          <Link className="text-sm font-medium hover:text-primary transition-colors" href="#features">
            Features
          </Link>
          <Link className="text-sm font-medium hover:text-primary transition-colors" href="/login">
            Login
          </Link>
          <Link className="text-sm font-medium bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors" href="/register">
            Get Started
          </Link>
        </nav>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 bg-gradient-to-b from-white to-gray-50">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="flex flex-col items-center space-y-4 text-center">
              <div className="space-y-2">
                <h1 className="text-4xl font-extrabold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
                  Smart Way to <span className="text-primary">Manage</span> Your Money
                </h1>
                <p className="mx-auto max-w-[700px] text-gray-500 md:text-xl/relaxed lg:text-2xl/relaxed italic">
                  Take control of your finances, track spending, and reach your saving goals with ease.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 pt-8">
                <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-white font-bold px-8 h-12 text-lg">
                  <Link href="/register">
                    Start Free Trial <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="border-2 border-primary text-primary hover:bg-primary/5 font-bold px-8 h-12 text-lg">
                  <Link href="/login">View Demo</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Everything You Need</h2>
                <p className="max-w-[900px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Powerful features to help you keep track of every penny without the headache.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="flex flex-col items-center space-y-4 p-6 bg-white rounded-2xl shadow-sm border hover:shadow-md transition-shadow">
                <div className="p-3 bg-primary/10 rounded-xl">
                  <Wallet className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold">Expense Tracking</h3>
                <p className="text-gray-500 text-center text-sm">Log your daily expenses in seconds and categorize them automatically.</p>
              </div>
              <div className="flex flex-col items-center space-y-4 p-6 bg-white rounded-2xl shadow-sm border hover:shadow-md transition-shadow">
                <div className="p-3 bg-primary/10 rounded-xl">
                  <TrendingUp className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold">Smart Analysis</h3>
                <p className="text-gray-500 text-center text-sm">Visualize your spending patterns with beautiful charts and insights.</p>
              </div>
              <div className="flex flex-col items-center space-y-4 p-6 bg-white rounded-2xl shadow-sm border hover:shadow-md transition-shadow">
                <div className="p-3 bg-primary/10 rounded-xl">
                  <ShieldCheck className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold">Secure Data</h3>
                <p className="text-gray-500 text-center text-sm">Your financial data is encrypted and secure with bank-level protection.</p>
              </div>
              <div className="flex flex-col items-center space-y-4 p-6 bg-white rounded-2xl shadow-sm border hover:shadow-md transition-shadow">
                <div className="p-3 bg-primary/10 rounded-xl">
                  <CreditCard className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold">Budget Planning</h3>
                <p className="text-gray-500 text-center text-sm">Set monthly budgets for different categories and stay on track.</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="w-full py-12 md:py-24 lg:py-32 bg-primary text-white">
          <div className="container px-4 md:px-6 mx-auto text-center">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl mb-6">Ready to Master Your Finances?</h2>
            <p className="mx-auto max-w-[600px] text-primary-foreground/80 md:text-xl lg:text-lg xl:text-xl mb-8">
              Join thousands of users who have transformed their relationship with money using MoneyManager.
            </p>
            <Button asChild size="lg" variant="secondary" className="bg-white text-primary hover:bg-gray-100 font-bold px-10 h-14 text-xl">
              <Link href="/register">Create Your Account</Link>
            </Button>
          </div>
        </section>
      </main>

      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t font-medium text-gray-500">
        <p className="text-xs">© 2026 MoneyManager. All rights reserved.</p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link className="text-xs hover:underline underline-offset-4" href="#">
            Terms of Service
          </Link>
          <Link className="text-xs hover:underline underline-offset-4" href="#">
            Privacy Policy
          </Link>
        </nav>
      </footer>
    </div>
  );
}
