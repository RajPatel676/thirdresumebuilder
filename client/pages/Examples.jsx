import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext.jsx";
import { Button } from "@/components/ui/button.jsx";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card.jsx";
import { FileText, ArrowLeft, Eye, Download } from "lucide-react";
import TemplateModern from "@/components/templates/TemplateModern.jsx";
import TemplateClassic from "@/components/templates/TemplateClassic.jsx";
import TemplateCreative from "@/components/templates/TemplateCreative.jsx";

const sampleData = {
  personalInfo: {
    fullName: "Sarah Johnson",
    email: "sarah.johnson@email.com",
    phone: "+1 (555) 987-6543",
    address: "New York, NY",
    linkedin: "linkedin.com/in/sarahjohnson",
    website: "sarahjohnson.dev"
  },
  education: [
    {
      id: "1",
      institution: "Stanford University",
      degree: "Master of Science",
      field: "Computer Science",
      startDate: "2020-09",
      endDate: "2022-06",
      gpa: "3.9/4.0"
    },
    {
      id: "2",
      institution: "UC Berkeley",
      degree: "Bachelor of Science",
      field: "Computer Science",
      startDate: "2016-08",
      endDate: "2020-05",
      gpa: "3.7/4.0"
    }
  ],
  experience: [
    {
      id: "1",
      company: "Meta",
      position: "Senior Software Engineer",
      startDate: "2022-07",
      endDate: "",
      current: true,
      description: "Lead frontend development for React-based applications serving millions of users\nImplemented performance optimizations reducing page load times by 40%\nMentored junior developers and conducted code reviews\nCollaborated with design teams to create intuitive user experiences"
    },
    {
      id: "2",
      company: "Apple",
      position: "Software Engineer",
      startDate: "2020-06",
      endDate: "2022-06",
      current: false,
      description: "Developed iOS applications using Swift and Objective-C\nContributed to core system features affecting millions of devices\nWorked in cross-functional teams to deliver high-quality software\nParticipated in design reviews and technical discussions"
    }
  ],
  skills: [
    { id: "1", name: "JavaScript", level: "Expert" },
    { id: "2", name: "React", level: "Expert" },
    { id: "3", name: "TypeScript", level: "Advanced" },
    { id: "4", name: "Node.js", level: "Advanced" },
    { id: "5", name: "Python", level: "Advanced" },
    { id: "6", name: "Swift", level: "Intermediate" },
    { id: "7", name: "AWS", level: "Intermediate" },
    { id: "8", name: "Docker", level: "Intermediate" }
  ]
};

export default function Examples() {
  const { user, token } = useAuth();
  const navigate = useNavigate();
  const [selectedTemplate, setSelectedTemplate] = useState(null);

  // Redirect if not authenticated
  if (!user || !token) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Card className="w-full max-w-md bg-card text-card-foreground border-border">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-bold text-destructive">Authentication Required</CardTitle>
            <CardDescription className="text-muted-foreground">
              Please log in to view resume examples and templates
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button
              onClick={() => navigate('/login')}
              className="w-full bg-primary text-primary-foreground hover:bg-secondary"
            >
              Go to Login
            </Button>
            <Button
              onClick={() => navigate('/')}
              variant="outline"
              className="w-full border-border text-foreground hover:bg-secondary"
            >
              Back to Home
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const templates = [
    { 
      id: "modern", 
      name: "Modern Template", 
      description: "Clean and professional with gradients and modern design elements",
      component: TemplateModern
    },
    { 
      id: "classic", 
      name: "Classic Template", 
      description: "Traditional and formal layout perfect for conservative industries",
      component: TemplateClassic
    },
    { 
      id: "creative", 
      name: "Creative Template", 
      description: "Eye-catching design with sidebar layout for creative professionals",
      component: TemplateCreative
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-background border-b border-border">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link to="/">
              <Button variant="ghost" size="sm" className="text-foreground hover:text-primary hover:bg-secondary">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Home
              </Button>
            </Link>
            <div className="w-10 h-10 bg-primary text-primary-foreground flex items-center justify-center">
              <FileText className="w-6 h-6" />
            </div>
            <h1 className="text-2xl font-bold text-foreground">Resume Examples</h1>
          </div>
          <Link to="/builder">
            <Button className="bg-primary text-primary-foreground hover:bg-secondary">
              Start Building
            </Button>
          </Link>
        </div>
      </header>

      <div className="container mx-auto px-6 py-12">
        <div className="text-center mb-12">
          <h2 className="text-5xl font-bold text-foreground mb-6">
            Professional Resume Templates
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Choose from our collection of professionally designed resume templates.
            Each template is crafted to help you stand out and land your dream job.
          </p>
        </div>

        <div className="space-y-16">
          {templates.map((template, index) => {
            const TemplateComponent = template.component;
            return (
              <div key={template.id} className="space-y-8">
                <div className="text-center">
                  <div className="inline-flex items-center px-6 py-3 bg-primary text-primary-foreground font-semibold mb-6">
                    {template.name}
                  </div>
                  <h3 className="text-3xl font-bold text-foreground mb-4">
                    {template.name}
                  </h3>
                  <p className="text-muted-foreground max-w-2xl mx-auto text-lg leading-relaxed">
                    {template.description}
                  </p>
                </div>

                <div className="bg-card border border-border">
                  <div className="p-4 bg-secondary border-b border-border flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-destructive"></div>
                      <div className="w-3 h-3 bg-score-good"></div>
                      <div className="w-3 h-3 bg-score-excellent"></div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => setSelectedTemplate(template)}
                        className="border-border text-foreground hover:bg-secondary"
                      >
                        <Eye className="w-4 h-4 mr-2" />
                        View Full Size
                      </Button>
                      <Link to="/builder">
                        <Button size="sm" className="bg-primary text-primary-foreground hover:bg-secondary">
                          Use This Template
                        </Button>
                      </Link>
                    </div>
                  </div>
                  <div className="p-8 bg-secondary">
                    <div className="transform scale-50 origin-top-left" style={{ width: '200%', height: '400px', overflow: 'hidden' }}>
                      <TemplateComponent
                        personalInfo={sampleData.personalInfo}
                        education={sampleData.education}
                        experience={sampleData.experience}
                        skills={sampleData.skills}
                      />
                    </div>
                  </div>
                </div>

                {index < templates.length - 1 && (
                  <div className="border-b border-border mx-auto w-24"></div>
                )}
              </div>
            );
          })}
        </div>

        <div className="text-center mt-16">
          <div className="bg-secondary border border-border p-12 text-card-foreground">
            <h3 className="text-4xl font-bold mb-6 text-primary">Ready to Build Your Resume?</h3>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
              Choose your favorite template and start building your professional resume in minutes with our AI-powered builder.
            </p>
            <Link to="/builder">
              <Button size="lg" className="text-lg px-10 py-6 bg-primary text-primary-foreground hover:bg-muted">
                Start Building Now
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Full Size Modal */}
      {selectedTemplate && (
        <div
          className="fixed inset-0 bg-background/80 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          onClick={() => setSelectedTemplate(null)}
        >
          <div
            className="bg-card border border-border max-w-4xl w-full max-h-[90vh] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-6 border-b border-border">
              <h3 className="text-xl font-semibold text-card-foreground">{selectedTemplate.name} - Full Size Preview</h3>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setSelectedTemplate(null)}
                className="border-border text-foreground hover:bg-secondary"
              >
                Close
              </Button>
            </div>
            <div className="overflow-auto max-h-[calc(90vh-120px)]">
              <div className="p-6 bg-secondary">
                {(() => {
                  const TemplateComponent = selectedTemplate.component;
                  return (
                    <TemplateComponent
                      personalInfo={sampleData.personalInfo}
                      education={sampleData.education}
                      experience={sampleData.experience}
                      skills={sampleData.skills}
                    />
                  );
                })()}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
