import { Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext.jsx";
import { Button } from "@/components/ui/button.jsx";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card.jsx";
import { Badge } from "@/components/ui/badge.jsx";
import { 
  CheckCircle, FileText, Brain, Download, Upload, Star, 
  ArrowRight, Zap, Shield, Users, BarChart3, Sparkles,
  Rocket, Award, Clock, Target, TrendingUp, Globe, ChevronDown
} from "lucide-react";

export default function GoogleIndex() {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-background">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary text-primary-foreground flex items-center justify-center">
              <FileText className="w-6 h-6" />
            </div>
            <span className="text-xl font-bold text-foreground">CareerCraft</span>
          </div>
          <nav className="hidden md:flex items-center space-x-8">
            <a
              href="#features"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="text-foreground hover:text-primary transition-colors cursor-pointer"
            >
              Features
            </a>
            <Link to="/examples" className="text-foreground hover:text-primary transition-colors">Examples</Link>
            <a
              href="#testimonials"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('testimonials')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="text-foreground hover:text-primary transition-colors cursor-pointer"
            >
              Reviews
            </a>
            {user ? (
              <>
                <Link to="/dashboard" className="text-foreground hover:text-primary transition-colors">Dashboard</Link>
                <Link to="/builder" className="text-foreground hover:text-primary transition-colors">Builder</Link>
                <Button
                  onClick={logout}
                  variant="ghost"
                  className="text-foreground hover:text-primary transition-colors"
                >
                  Logout
                </Button>
              </>
            ) : (
              <Link to="/login" className="text-foreground hover:text-primary transition-colors">Sign In</Link>
            )}
            <Link to={user ? "/ai-analysis" : "/login"}>
              <Button className="bg-primary text-primary-foreground hover:bg-secondary">
                {user ? "Get Started" : "Login to Get Started"}
              </Button>
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="text-left">
              <div className="flex items-center gap-2 mb-6">
                <Badge className="bg-secondary text-secondary-foreground border-border px-4 py-2">
                  <Sparkles className="w-4 h-4 mr-2" />
                  Powered by Advanced AI
                </Badge>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold mb-8 leading-tight">
                <span className="text-foreground">
                  Build Your
                </span>
                <br />
                <span className="text-primary">
                  Career Success
                </span>
                <br />
                <span className="text-accent">
                  with AI Power
                </span>
              </h1>
              <p className="text-xl text-muted-foreground mb-10 leading-relaxed max-w-2xl">
                Transform your career with intelligent resume analysis, smart recommendations, and professional scoring.
                Create industry-optimized resumes that guarantee interview calls.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <Link to={user ? "/builder" : "/login"}>
                  <Button size="lg" className="bg-primary text-primary-foreground hover:bg-secondary px-8 py-4 text-lg">
                    <Rocket className="w-5 h-5 mr-2" />
                    {user ? "Start Building" : "Login to Start"}
                  </Button>
                </Link>
                <Link to={user ? "/ai-analysis" : "/register"}>
                  <Button variant="outline" size="lg" className="border-primary text-primary hover:bg-secondary px-8 py-4 text-lg">
                    <Brain className="w-5 h-5 mr-2" />
                    {user ? "AI Analysis" : "Try AI Analysis"}
                  </Button>
                </Link>
              </div>

              {/* Trust Indicators */}
              <div className="flex flex-wrap gap-6">
                <div className="flex items-center gap-2">
                  <Shield className="w-5 h-5 text-accent" />
                  <span className="text-muted-foreground text-sm">ATS Optimized</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-accent" />
                  <span className="text-muted-foreground text-sm">50K+ Users</span>
                </div>
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 text-accent" />
                  <span className="text-muted-foreground text-sm">4.9/5 Rating</span>
                </div>
              </div>
            </div>

            {/* Right Content */}
            <div className="relative">
              <Card className="bg-card text-card-foreground border-border p-8">
                <h3 className="font-bold text-xl text-foreground mb-4">AI Analysis Preview</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">ATS Score</span>
                    <span className="text-accent font-bold">95%</span>
                  </div>
                  <div className="h-2 bg-secondary">
                    <div className="h-2 bg-primary w-4/5"></div>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    "Excellent keyword optimization and professional formatting"
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-secondary">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-bold mb-6 text-foreground">
              Everything You Need for Career Success
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Our AI-powered platform provides cutting-edge tools to create, optimize, and share your professional resume.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            <Card className="bg-card text-card-foreground border-border">
              <CardHeader className="pb-4">
                <div className="w-16 h-16 bg-secondary flex items-center justify-center mb-6">
                  <Brain className="w-8 h-8 text-primary" />
                </div>
                <CardTitle className="text-xl font-bold text-foreground">
                  AI-Powered Analysis
                </CardTitle>
                <CardDescription className="text-muted-foreground">
                  Get intelligent suggestions to improve your resume with our advanced AI system that understands industry requirements
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="bg-card text-card-foreground border-border">
              <CardHeader className="pb-4">
                <div className="w-16 h-16 bg-secondary flex items-center justify-center mb-6">
                  <BarChart3 className="w-8 h-8 text-accent" />
                </div>
                <CardTitle className="text-xl font-bold text-foreground">
                  Smart Scoring System
                </CardTitle>
                <CardDescription className="text-muted-foreground">
                  Real-time ATS compatibility scoring with detailed feedback and actionable improvement recommendations
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="bg-card text-card-foreground border-border">
              <CardHeader className="pb-4">
                <div className="w-16 h-16 bg-secondary flex items-center justify-center mb-6">
                  <FileText className="w-8 h-8 text-primary" />
                </div>
                <CardTitle className="text-xl font-bold text-foreground">
                  Professional Templates
                </CardTitle>
                <CardDescription className="text-muted-foreground">
                  Choose from 10+ professionally designed templates optimized for different industries and career levels
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="bg-card text-card-foreground border-border">
              <CardHeader className="pb-4">
                <div className="w-16 h-16 bg-secondary flex items-center justify-center mb-6">
                  <Upload className="w-8 h-8 text-accent" />
                </div>
                <CardTitle className="text-xl font-bold text-foreground">
                  Smart Import & Export
                </CardTitle>
                <CardDescription className="text-muted-foreground">
                  Upload existing resumes for instant analysis or export in multiple formats including PDF, Word, and plain text
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              What Our Users Say
            </h2>
            <p className="text-muted-foreground text-lg">
              Real success stories from professionals who landed their dream jobs
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-card text-card-foreground border-border p-6">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-primary text-primary-foreground flex items-center justify-center mr-4">
                  <span className="font-bold">SJ</span>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">Sarah Johnson</h4>
                  <p className="text-muted-foreground text-sm">Software Engineer</p>
                </div>
              </div>
              <p className="text-muted-foreground mb-4">
                "CareerCraft's AI analysis helped me identify weak points in my resume. Got 3 interview calls within a week!"
              </p>
              <div className="flex text-accent">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
            </Card>

            <Card className="bg-card text-card-foreground border-border p-6">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-accent text-accent-foreground flex items-center justify-center mr-4">
                  <span className="font-bold">MR</span>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">Michael Rodriguez</h4>
                  <p className="text-muted-foreground text-sm">Marketing Manager</p>
                </div>
              </div>
              <p className="text-muted-foreground mb-4">
                "The professional templates are amazing. My resume looks so much more polished and professional now."
              </p>
              <div className="flex text-accent">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
            </Card>

            <Card className="bg-card text-card-foreground border-border p-6">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-primary text-primary-foreground flex items-center justify-center mr-4">
                  <span className="font-bold">AC</span>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">Amanda Chen</h4>
                  <p className="text-muted-foreground text-sm">Data Scientist</p>
                </div>
              </div>
              <p className="text-muted-foreground mb-4">
                "The ATS optimization feature is a game-changer. Finally, my resume passes through automated systems!"
              </p>
              <div className="flex text-accent">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-secondary">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Trusted by Professionals Worldwide
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <Card className="text-center p-6 bg-card text-card-foreground border-border">
              <div className="text-3xl font-bold text-primary mb-2">50K+</div>
              <div className="text-muted-foreground">Resumes Created</div>
            </Card>
            <Card className="text-center p-6 bg-card text-card-foreground border-border">
              <div className="text-3xl font-bold text-accent mb-2">95%</div>
              <div className="text-muted-foreground">Success Rate</div>
            </Card>
            <Card className="text-center p-6 bg-card text-card-foreground border-border">
              <div className="text-3xl font-bold text-primary mb-2">4.9/5</div>
              <div className="text-muted-foreground">User Rating</div>
            </Card>
            <Card className="text-center p-6 bg-card text-card-foreground border-border">
              <div className="text-3xl font-bold text-accent mb-2">24/7</div>
              <div className="text-muted-foreground">AI Support</div>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-5xl font-bold mb-6">
            Ready to Transform Your Career?
          </h2>
          <p className="text-xl mb-10 max-w-3xl mx-auto opacity-90">
            Join thousands of professionals who have successfully landed their dream jobs with our AI-powered resume platform.
          </p>
          <Link to={user ? "/builder" : "/register"}>
            <Button
              size="lg"
              className="bg-background text-foreground hover:bg-secondary px-8 py-4 text-lg"
            >
              <Sparkles className="w-5 h-5 mr-2" />
              {user ? "Start Building Now" : "Sign Up to Start Building"}
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-background text-foreground border-t border-border">
        <div className="container mx-auto px-6 py-16">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 bg-primary text-primary-foreground flex items-center justify-center">
                  <FileText className="w-5 h-5" />
                </div>
                <span className="text-xl font-bold text-foreground">CareerCraft</span>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Build professional resumes with AI-powered suggestions and ATS optimization. Trusted by professionals worldwide.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold text-foreground mb-6">Product</h3>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li><a href="#features" onClick={(e) => { e.preventDefault(); document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' }); }} className="hover:text-primary transition-colors cursor-pointer">Features</a></li>
                <li><Link to="/examples" className="hover:text-primary transition-colors">Examples</Link></li>
                <li><Link to="/builder" className="hover:text-primary transition-colors">Builder</Link></li>
                <li><Link to="/ai-analysis" className="hover:text-primary transition-colors">AI Analysis</Link></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-foreground mb-6">Company</h3>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li><a href="#about" className="hover:text-primary transition-colors cursor-pointer">About</a></li>
                <li><a href="#contact" className="hover:text-primary transition-colors cursor-pointer">Contact</a></li>
                <li><Link to="/upload" className="hover:text-primary transition-colors">Upload Resume</Link></li>
                <li><Link to="/cover-letter" className="hover:text-primary transition-colors">Cover Letter</Link></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-foreground mb-6">Legal</h3>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li><a href="#privacy" className="hover:text-primary transition-colors cursor-pointer">Privacy Policy</a></li>
                <li><a href="#terms" className="hover:text-primary transition-colors cursor-pointer">Terms of Service</a></li>
                <li><a href="#cookies" className="hover:text-primary transition-colors cursor-pointer">Cookie Policy</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-border mt-12 pt-8 text-center">
            <p className="text-muted-foreground text-sm">
              © 2024 CareerCraft. All rights reserved. Built with ❤️ for job seekers worldwide.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
