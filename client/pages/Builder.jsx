import React, { useState, useEffect } from "react";
import { useAuth } from "../contexts/AuthContext.jsx";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useToast } from "@/hooks/use-toast.js";
import { Button } from "@/components/ui/button.jsx";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card.jsx";
import { Input } from "@/components/ui/input.jsx";
import { Label } from "@/components/ui/label.jsx";
import { Textarea } from "@/components/ui/textarea.jsx";
// Simple select component - we'll use native select for now
import { Badge } from "@/components/ui/badge.jsx";
import { Plus, Minus, FileText, User, GraduationCap, Briefcase, Award, Languages, Download, Eye, Palette, BarChart3, MessageSquare, Shield, Folder, Sparkles, Save, LogOut, Home, RefreshCw } from "lucide-react";

// Import templates
import TemplateModern from "@/components/templates/TemplateModern.jsx";
import TemplateClassic from "@/components/templates/TemplateClassic.jsx";
import TemplateCreative from "@/components/templates/TemplateCreative.jsx";
import TemplateElegant from "@/components/templates/TemplateElegant.jsx";
import TemplateExecutive from "@/components/templates/TemplateExecutive.jsx";
import TemplateMinimal from "@/components/templates/TemplateMinimal.jsx";
import TemplateTechnical from "@/components/templates/TemplateTechnical.jsx";

// Import scoring component
import ResumeScoring from "@/components/ResumeScoring.jsx";

export default function Builder() {
  const { user, token, logout } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [searchParams] = useSearchParams();

  const [activeSection, setActiveSection] = useState("personal");
  const [selectedTemplate, setSelectedTemplate] = useState("modern");
  const [showPreview, setShowPreview] = useState(false);
  const [sidePreview, setSidePreview] = useState(false);
  const [currentResumeId, setCurrentResumeId] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isLoadingSample, setIsLoadingSample] = useState(false);
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);
  const [resumeScore, setResumeScore] = useState(85);
  const [isCalculatingScore, setIsCalculatingScore] = useState(false);
  const [scoreDetails, setScoreDetails] = useState(null);
  const [lastApiFailure, setLastApiFailure] = useState(null);
  const [showScoreDetails, setShowScoreDetails] = useState(false);
  
  const [personalInfo, setPersonalInfo] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    linkedin: "",
    website: ""
  });

  const [education, setEducation] = useState([
    {
      id: "1",
      institution: "",
      degree: "",
      field: "",
      startDate: "",
      endDate: "",
      gpa: ""
    }
  ]);

  const [experience, setExperience] = useState([
    {
      id: "1",
      company: "",
      position: "",
      startDate: "",
      endDate: "",
      current: false,
      description: ""
    }
  ]);

  const [skills, setSkills] = useState([
    { id: "1", name: "", level: "Beginner" }
  ]);

  const [summary, setSummary] = useState("");

  const [certifications, setCertifications] = useState([
    { id: "1", name: "", issuer: "", date: "" }
  ]);

  const [projects, setProjects] = useState([
    { id: "1", name: "", description: "", technologies: [] }
  ]);

  // Sample data for demonstration
  const sampleData = {
    personalInfo: {
      fullName: "John Smith",
      email: "john.smith@email.com",
      phone: "+1 (555) 123-4567",
      address: "New York, NY, USA",
      linkedin: "linkedin.com/in/johnsmith",
      website: "johnsmith.dev"
    },
    summary: "Experienced Software Engineer with 5+ years of expertise in full-stack development, cloud technologies, and agile methodologies. Proven track record of delivering scalable solutions and leading cross-functional teams to achieve business objectives.",
    education: [
      {
        id: "1",
        institution: "Stanford University",
        degree: "Master of Science",
        field: "Computer Science",
        startDate: "2018",
        endDate: "2020",
        gpa: "3.8"
      },
      {
        id: "2",
        institution: "University of California, Berkeley",
        degree: "Bachelor of Science",
        field: "Computer Engineering",
        startDate: "2014",
        endDate: "2018",
        gpa: "3.6"
      }
    ],
    experience: [
      {
        id: "1",
        company: "Google",
        position: "Senior Software Engineer",
        startDate: "2022",
        endDate: "",
        current: true,
        description: "• Led development of scalable microservices architecture serving 10M+ users\n• Improved system performance by 40% through optimization and caching strategies\n• Mentored junior developers and established best practices for code quality"
      },
      {
        id: "2",
        company: "Meta",
        position: "Software Engineer",
        startDate: "2020",
        endDate: "2022",
        current: false,
        description: "• Developed and maintained React-based user interfaces for social media platform\n• Collaborated with product managers to implement new features affecting millions of users\n• Reduced page load times by 30% through code splitting and lazy loading"
      }
    ],
    skills: [
      { id: "1", name: "JavaScript", level: "Expert" },
      { id: "2", name: "Python", level: "Advanced" },
      { id: "3", name: "React", level: "Expert" },
      { id: "4", name: "Node.js", level: "Advanced" },
      { id: "5", name: "AWS", level: "Intermediate" }
    ],
    certifications: [
      { id: "1", name: "AWS Certified Solutions Architect", issuer: "Amazon Web Services", date: "2023" },
      { id: "2", name: "Google Cloud Professional Developer", issuer: "Google Cloud", date: "2022" }
    ],
    projects: [
      {
        id: "1",
        name: "E-commerce Platform",
        description: "Built a full-stack e-commerce platform using React, Node.js, and MongoDB. Implemented payment processing, inventory management, and real-time notifications.",
        technologies: ["React", "Node.js", "MongoDB", "Stripe API"]
      },
      {
        id: "2",
        name: "AI Resume Analyzer",
        description: "Developed an AI-powered resume analysis tool using machine learning algorithms to provide feedback and scoring for job applications.",
        technologies: ["Python", "TensorFlow", "Flask", "React"]
      }
    ]
  };

  const loadSampleData = () => {
    setIsLoadingSample(true);
    setTimeout(() => {
      setPersonalInfo(sampleData.personalInfo);
      setSummary(sampleData.summary);
      setEducation(sampleData.education);
      setExperience(sampleData.experience);
      setSkills(sampleData.skills);
      setCertifications(sampleData.certifications);
      setProjects(sampleData.projects);
      setIsLoadingSample(false);
    }, 1000);
  };

  const addEducation = () => {
    const newId = (education.length + 1).toString();
    setEducation([...education, {
      id: newId,
      institution: "",
      degree: "",
      field: "",
      startDate: "",
      endDate: "",
      gpa: ""
    }]);
  };

  const removeEducation = (id) => {
    setEducation(education.filter(edu => edu.id !== id));
  };

  const updateEducation = (id, field, value) => {
    setEducation(education.map(edu => 
      edu.id === id ? { ...edu, [field]: value } : edu
    ));
  };

  const addExperience = () => {
    const newId = (experience.length + 1).toString();
    setExperience([...experience, {
      id: newId,
      company: "",
      position: "",
      startDate: "",
      endDate: "",
      current: false,
      description: ""
    }]);
  };

  const removeExperience = (id) => {
    setExperience(experience.filter(exp => exp.id !== id));
  };

  const updateExperience = (id, field, value) => {
    setExperience(experience.map(exp => 
      exp.id === id ? { ...exp, [field]: value } : exp
    ));
  };

  const addSkill = () => {
    const newId = (skills.length + 1).toString();
    setSkills([...skills, { id: newId, name: "", level: "Beginner" }]);
  };

  const removeSkill = (id) => {
    setSkills(skills.filter(skill => skill.id !== id));
  };

  const updateSkill = (id, field, value) => {
    setSkills(skills.map(skill => 
      skill.id === id ? { ...skill, [field]: value } : skill
    ));
  };

  const addCertification = () => {
    const newId = (certifications.length + 1).toString();
    setCertifications([...certifications, { id: newId, name: "", issuer: "", date: "" }]);
  };

  const removeCertification = (id) => {
    setCertifications(certifications.filter(cert => cert.id !== id));
  };

  const updateCertification = (id, field, value) => {
    setCertifications(certifications.map(cert => 
      cert.id === id ? { ...cert, [field]: value } : cert
    ));
  };

  const addProject = () => {
    const newId = (projects.length + 1).toString();
    setProjects([...projects, { id: newId, name: "", description: "", technologies: [] }]);
  };

  const removeProject = (id) => {
    setProjects(projects.filter(project => project.id !== id));
  };

  const updateProject = (id, field, value) => {
    setProjects(projects.map(project => 
      project.id === id ? { ...project, [field]: value } : project
    ));
  };

  const sections = [
    { id: "personal", label: "Personal Info", icon: User },
    { id: "summary", label: "Summary", icon: MessageSquare },
    { id: "education", label: "Education", icon: GraduationCap },
    { id: "experience", label: "Experience", icon: Briefcase },
    { id: "skills", label: "Skills", icon: Award },
    { id: "certifications", label: "Certifications", icon: Shield },
    { id: "projects", label: "Projects", icon: Folder },
    { id: "templates", label: "Templates", icon: Palette },
    { id: "download", label: "Download", icon: Download },
  ];

  const templates = [
    { id: "modern", name: "Modern", description: "Clean and professional with gradients", component: TemplateModern },
    { id: "classic", name: "Classic", description: "Traditional and formal layout", component: TemplateClassic },
    { id: "creative", name: "Creative", description: "Eye-catching design with sidebar", component: TemplateCreative },
    { id: "elegant", name: "Elegant", description: "Sophisticated design with refined typography", component: TemplateElegant },
    { id: "executive", name: "Executive", description: "Professional layout for senior positions", component: TemplateExecutive },
    { id: "minimal", name: "Minimal", description: "Clean and simple design focused on content", component: TemplateMinimal },
    { id: "technical", name: "Technical", description: "Optimized for technical and engineering roles", component: TemplateTechnical },
  ];

  // ... rest of the functions will be included in the next part

  const handleGeneratePDF = async () => {
    if (!token) {
      toast({
        title: "Authentication Required",
        description: "Please login to generate PDF",
        variant: "destructive"
      });
      return;
    }

    setIsGeneratingPDF(true);
    try {
      console.log('=== PDF GENERATION DEBUG ===');
      console.log('Selected Template:', selectedTemplate);
      console.log('Selected Template Type:', typeof selectedTemplate);
      console.log('Available Templates:', templates.map(t => t.id));
      console.log('Template exists in list:', templates.some(t => t.id === selectedTemplate));
      console.log('Template object:', templates.find(t => t.id === selectedTemplate));

      // Validate template before sending
      if (!templates.some(t => t.id === selectedTemplate)) {
        toast({
          title: "Template Error",
          description: `Invalid template: ${selectedTemplate}. Using default template.`,
          variant: "destructive"
        });
        setSelectedTemplate("modern");
        return;
      }

      // Final template verification
      const templateObj = templates.find(t => t.id === selectedTemplate);
      if (!templateObj) {
        toast({
          title: "Template Error",
          description: `Template "${selectedTemplate}" not found. Please select a valid template.`,
          variant: "destructive"
        });
        return;
      }

      console.log('✅ Final Template Verification:', {
        id: templateObj.id,
        name: templateObj.name,
        description: templateObj.description,
        componentExists: !!templateObj.component
      });

      const resumeData = {
        resume_data: {
          personal_info: personalInfo,
          education,
          experience,
          skills,
          summary,
          certifications,
          projects
        },
        template: selectedTemplate
      };

      console.log('PDF Request Data:', JSON.stringify(resumeData, null, 2));

      const response = await fetch('/api/pdf/generate-custom', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(resumeData)
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();

      if (result.success && result.filename) {
        // Download the generated PDF
        const downloadResponse = await fetch(`/api/pdf/download/${result.filename}`, {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });

        if (downloadResponse.ok) {
          const blob = await downloadResponse.blob();
          const url = window.URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.style.display = 'none';
          a.href = url;
          a.download = `resume-${personalInfo.fullName || 'resume'}.pdf`;
          document.body.appendChild(a);
          a.click();
          window.URL.revokeObjectURL(url);
          document.body.removeChild(a);

          toast({
            title: "PDF Generated",
            description: "Your resume has been downloaded successfully!"
          });
        } else {
          throw new Error('Failed to download PDF');
        }
      } else {
        throw new Error(result.message || 'PDF generation failed');
      }
    } catch (error) {
      console.error('PDF generation error:', error);
      toast({
        title: "PDF Generation Failed",
        description: "Failed to generate PDF. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsGeneratingPDF(false);
    }
  };

  const handleSaveDraft = async () => {
    if (!token) {
      toast({
        title: "Authentication Required",
        description: "Please login to save draft",
        variant: "destructive"
      });
      return;
    }

    setIsSaving(true);
    try {
      const resumeData = {
        title: `${personalInfo.fullName || 'Untitled'} Resume`,
        data: {
          personalInfo,
          education,
          experience,
          skills,
          summary,
          certifications,
          projects,
          template: selectedTemplate
        },
        template: selectedTemplate,
        status: 'draft'
      };

      console.log('=== SAVE DRAFT DEBUG ===');
      console.log('Saving resume data:', JSON.stringify(resumeData, null, 2));
      console.log('Current resume ID:', currentResumeId);
      console.log('Token present:', !!token);

      let response;
      if (currentResumeId) {
        // Update existing resume
        response = await fetch(`/api/resumes/${currentResumeId}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify(resumeData)
        });
      } else {
        // Create new resume
        response = await fetch('/api/resumes', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify(resumeData)
        });
      }

      let result;
      if (!response.ok) {
        let errorText;
        try {
          errorText = await response.text();
        } catch (e) {
          errorText = 'Unable to read error response';
        }
        console.error('Save draft response error:', {
          status: response.status,
          statusText: response.statusText,
          body: errorText
        });
        throw new Error(`HTTP error! status: ${response.status} - ${errorText}`);
      } else {
        result = await response.json();
        console.log('Save draft success response:', result);
      }

      if (result.success) {
        setCurrentResumeId(result.data.resume._id);
        toast({
          title: "Draft Saved",
          description: "Your resume draft has been saved successfully!"
        });
      } else {
        throw new Error(result.message || 'Save failed');
      }
    } catch (error) {
      console.error('Save draft error:', error);
      toast({
        title: "Save Failed",
        description: "Failed to save draft. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsSaving(false);
    }
  };

  const calculateResumeScore = async () => {
    setIsCalculatingScore(true);
    try {
      const resumeData = {
        personalInfo,
        education,
        experience,
        skills,
        summary,
        certifications,
        projects
      };

      // Convert resume data to text format for analysis
      const resumeText = `
        ${personalInfo.fullName || 'Name not provided'}
        ${personalInfo.email || ''}
        ${personalInfo.phone || ''}

        SUMMARY:
        ${summary || 'No summary provided'}

        EXPERIENCE:
        ${experience.map(exp => `
          ${exp.position || 'Position'} at ${exp.company || 'Company'}
          ${exp.startDate} - ${exp.current ? 'Present' : exp.endDate}
          ${exp.description || ''}
        `).join('\n')}

        EDUCATION:
        ${education.map(edu => `
          ${edu.degree || 'Degree'} in ${edu.field || 'Field'}
          ${edu.institution || 'Institution'}
          ${edu.startDate} - ${edu.endDate}
        `).join('\n')}

        SKILLS:
        ${skills.map(skill => skill.name).filter(Boolean).join(', ')}

        PROJECTS:
        ${projects.map(proj => `
          ${proj.name || 'Project'}: ${proj.description || ''}
          Technologies: ${Array.isArray(proj.technologies) ? proj.technologies.join(', ') : proj.technologies || ''}
        `).join('\n')}

        CERTIFICATIONS:
        ${certifications.map(cert => `
          ${cert.name || 'Certification'} - ${cert.issuer || 'Issuer'} (${cert.date || ''})
        `).join('\n')}
      `.trim();

      // First try the Node.js AI analyzer (with network error handling)
      // Skip API call if we've had a recent failure (within last 30 seconds)
      const now = Date.now();
      const skipApiCall = lastApiFailure && (now - lastApiFailure) < 30000;

      if (!skipApiCall) {
        try {
          const controller = new AbortController();
          const timeoutId = setTimeout(() => controller.abort(), 10000); // 10 second timeout

          const response = await fetch('/api/test-ai', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            resumeText: resumeText,
            resumeData: resumeData
          }),
          signal: controller.signal
        });

        clearTimeout(timeoutId);

        if (response.ok) {
          const result = await response.json();
          if (result.success && result.data) {
            let score = result.data.overall_score || result.data.score || 85;
            // Ensure score is within 0-100 range
            score = Math.max(0, Math.min(100, score));
            setResumeScore(Math.round(score));
            setScoreDetails(result.data);
            console.log('Resume score calculated via AI:', score);
            return; // Exit early if AI analysis succeeded
          } else {
            console.log('AI analysis returned unsuccessful result:', result.message || 'Unknown error');
            // Check if it's a quota/rate limit issue
            if (result.error && (result.error.includes('quota') || result.error.includes('rate') || result.error.includes('429'))) {
              setLastApiFailure(Date.now());
              console.log('AI service quota exceeded, will use fallback scoring for next 30 seconds');
            }
          }
        } else {
          console.log(`AI endpoint returned ${response.status}, using fallback scoring`);
          if (response.status === 429) {
            setLastApiFailure(Date.now());
          }
        }
      } catch (fetchError) {
        if (fetchError.name === 'AbortError') {
          console.log('AI service request timed out, using fallback scoring');
        } else if (fetchError.message?.includes('Failed to fetch')) {
          console.log('Network connection error to AI service, using fallback scoring');
        } else {
          console.log('Error connecting to AI service, using fallback scoring:', fetchError.message);
        }
        // Mark API failure time to prevent excessive retries
        setLastApiFailure(Date.now());
        // Don't re-throw the error, just continue to fallback
        }
      } else {
        console.log('Skipping AI service call due to recent failure, using fallback scoring');
      }

      // Fallback scoring when AI is unavailable
      {
        // Enhanced fallback scoring algorithm
        let score = 0;
        let categoryScores = {};

        // Personal info completeness (25 points)
        const personalFields = ['fullName', 'email', 'phone', 'address'];
        const filledPersonal = personalFields.filter(field => personalInfo[field]?.trim()).length;
        const personalScore = (filledPersonal / personalFields.length) * 25;
        score += personalScore;
        categoryScores.personal_info = personalScore;

        // Experience quality and depth (30 points)
        const validExperience = experience.filter(exp => exp.company && exp.position).length;
        const experienceWithDescription = experience.filter(exp =>
          exp.company && exp.position && exp.description?.trim()
        ).length;
        let experienceScore = Math.min(validExperience * 10, 20); // Basic experience
        experienceScore += Math.min(experienceWithDescription * 5, 10); // Detailed descriptions
        score += experienceScore;
        categoryScores.experience = experienceScore;

        // Education (15 points)
        const validEducation = education.filter(edu => edu.institution && edu.degree).length;
        const educationScore = Math.min(validEducation * 15, 15);
        score += educationScore;
        categoryScores.education = educationScore;

        // Skills quantity and quality (15 points)
        const validSkills = skills.filter(skill => skill.name?.trim()).length;
        const skillsScore = Math.min(validSkills * 2, 15);
        score += skillsScore;
        categoryScores.skills = skillsScore;

        // Summary quality (10 points)
        let summaryScore = 0;
        if (summary?.trim()) {
          const wordCount = summary.trim().split(/\s+/).length;
          summaryScore = wordCount >= 20 ? 10 : Math.min(wordCount * 0.5, 10);
        }
        score += summaryScore;
        categoryScores.summary = summaryScore;

        // Projects (5 points)
        const validProjects = projects.filter(proj => proj.name?.trim()).length;
        const projectsScore = Math.min(validProjects * 2.5, 5);
        score += projectsScore;
        categoryScores.projects = projectsScore;

        const finalScore = Math.max(0, Math.min(100, score));
        setResumeScore(Math.round(finalScore));
        setScoreDetails({
          overall_score: Math.round(finalScore),
          category_scores: categoryScores,
          analysis_type: 'fallback',
          message: lastApiFailure && (Date.now() - lastApiFailure) < 30000
            ? 'Using enhanced local scoring (AI service temporarily unavailable)'
            : 'Using enhanced local scoring algorithm'
        });
      }
    } catch (error) {
      console.error('Resume scoring error:', error);
      // Calculate basic fallback score
      let score = 50; // Base score
      if (personalInfo.fullName) score += 10;
      if (personalInfo.email) score += 10;
      if (experience.some(exp => exp.company)) score += 15;
      if (education.some(edu => edu.institution)) score += 10;
      if (skills.some(skill => skill.name)) score += 5;

      setResumeScore(Math.round(score));
      setScoreDetails({
        overall_score: Math.round(score),
        analysis_type: 'basic_fallback',
        message: 'AI scoring temporarily unavailable - using basic calculation'
      });
    } finally {
      setIsCalculatingScore(false);
    }
  };

  // Load resume data if editing existing resume
  useEffect(() => {
    const resumeId = searchParams.get('resume');
    if (resumeId && token) {
      loadResumeData(resumeId);
    }
  }, [searchParams, token]);

  // Function to load resume data from API or use sample data
  const loadResumeData = async (resumeId) => {
    try {
      console.log('Loading resume:', resumeId);

      // First try to fetch from API
      const response = await fetch(`/api/resumes/${resumeId}`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        const result = await response.json();
        const resume = result.data.resume;

        // Load the resume data into state
        setPersonalInfo(resume.personalInfo || {
          fullName: "",
          email: "",
          phone: "",
          address: "",
          linkedin: "",
          website: ""
        });
        setEducation(resume.education || []);
        setExperience(resume.experience || []);
        setSkills(resume.skills || []);
        setSummary(resume.summary || "");
        setCertifications(resume.certifications || []);
        setProjects(resume.projects || []);
        setSelectedTemplate(resume.template || "modern");
        setCurrentResumeId(resumeId);

        toast({
          title: "✅ Resume Loaded",
          description: `${resume.title || 'Resume'} loaded successfully!`,
          duration: 3000
        });
      } else {
        // If API fails, use sample data based on resumeId
        loadResumeById(resumeId);
      }
    } catch (error) {
      console.error('Error loading resume:', error);
      // Fallback to sample data
      loadResumeById(resumeId);
    }
  };

  // Function to load resume sample data based on resumeId
  const loadResumeById = (resumeId) => {
    const sampleData = {
      'sample-1': {
        personalInfo: {
          fullName: "John Smith",
          email: "john.smith@email.com",
          phone: "+1 (555) 123-4567",
          address: "San Francisco, CA",
          linkedin: "linkedin.com/in/johnsmith",
          website: "johnsmith.dev"
        },
        education: [{
          id: "1",
          institution: "Stanford University",
          degree: "Master of Science",
          field: "Computer Science",
          startDate: "2018",
          endDate: "2020",
          gpa: "3.8"
        }],
        experience: [{
          id: "1",
          company: "Google",
          position: "Senior Software Engineer",
          startDate: "2020",
          endDate: "",
          current: true,
          description: "• Led development of scalable microservices architecture\n• Managed team of 5 engineers\n• Improved system performance by 40%"
        }],
        skills: [
          { id: "1", name: "JavaScript", level: "Expert" },
          { id: "2", name: "React", level: "Expert" },
          { id: "3", name: "Node.js", level: "Advanced" },
          { id: "4", name: "Python", level: "Advanced" }
        ],
        summary: "Experienced Software Engineer with 5+ years of expertise in full-stack development, specializing in React, Node.js, and cloud technologies. Proven track record of leading high-performance teams and delivering scalable solutions.",
        template: "modern"
      },
      'sample-2': {
        personalInfo: {
          fullName: "Sarah Johnson",
          email: "sarah.johnson@email.com",
          phone: "+1 (555) 987-6543",
          address: "New York, NY",
          linkedin: "linkedin.com/in/sarahjohnson",
          website: "sarahjohnson.marketing"
        },
        education: [{
          id: "1",
          institution: "NYU",
          degree: "Bachelor of Arts",
          field: "Marketing",
          startDate: "2016",
          endDate: "2020",
          gpa: "3.7"
        }],
        experience: [{
          id: "1",
          company: "Digital Marketing Agency",
          position: "Senior Marketing Specialist",
          startDate: "2020",
          endDate: "",
          current: true,
          description: "• Developed and executed digital marketing campaigns\n• Increased client engagement by 65%\n• Managed social media strategy for 20+ clients"
        }],
        skills: [
          { id: "1", name: "Digital Marketing", level: "Expert" },
          { id: "2", name: "Social Media", level: "Expert" },
          { id: "3", name: "Analytics", level: "Advanced" },
          { id: "4", name: "Content Strategy", level: "Advanced" }
        ],
        summary: "Creative Marketing Specialist with 4+ years of experience in digital marketing, social media management, and content strategy. Proven ability to drive engagement and increase brand awareness.",
        template: "creative"
      }
    };

    const data = sampleData[resumeId] || sampleData['sample-1'];

    setPersonalInfo(data.personalInfo);
    setEducation(data.education);
    setExperience(data.experience);
    setSkills(data.skills);
    setSummary(data.summary);
    setSelectedTemplate(data.template);
    setCurrentResumeId(resumeId);

    toast({
      title: "📝 Sample Data Loaded",
      description: "Sample resume data loaded for editing!",
      duration: 3000
    });
  };

  // Auto-calculate score when data changes (with throttling to prevent excessive calls)
  useEffect(() => {
    // Skip auto-calculation if we've had a recent API failure or are already calculating
    const now = Date.now();
    const recentFailure = lastApiFailure && (now - lastApiFailure) < 60000; // 1 minute cooldown

    if (isCalculatingScore || recentFailure) {
      return;
    }

    const timer = setTimeout(() => {
      calculateResumeScore().catch((error) => {
        console.log('Auto-calculation failed, will use fallback scoring:', error.message);
        // Don't re-throw the error to prevent it from bubbling up
      });
    }, 2000); // Increased debounce to 2 seconds

    return () => clearTimeout(timer);
  }, [personalInfo, education, experience, skills, summary, certifications, projects]);

  const renderPersonalSection = () => (
    <div className="space-y-8">
      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="fullName" className="text-sm font-semibold text-muted-foreground flex items-center gap-2">
            <User className="w-4 h-4 text-primary" />
            Full Name <span className="text-destructive">*</span>
          </Label>
          <Input
            id="fullName"
            value={personalInfo.fullName}
            onChange={(e) => setPersonalInfo({...personalInfo, fullName: e.target.value})}
            placeholder="John Doe"
            className="h-12 bg-input border-border text-foreground focus:border-primary"
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email" className="text-sm font-semibold text-muted-foreground flex items-center gap-2">
            <MessageSquare className="w-4 h-4 text-primary" />
            Email <span className="text-destructive">*</span>
          </Label>
          <Input
            id="email"
            type="email"
            value={personalInfo.email}
            onChange={(e) => setPersonalInfo({...personalInfo, email: e.target.value})}
            placeholder="john@example.com"
            className="h-12 bg-input border-border text-foreground focus:border-primary"
            required
          />
        </div>
      </div>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="phone" className="text-sm font-semibold text-muted-foreground">
            Phone
          </Label>
          <Input
            id="phone"
            value={personalInfo.phone}
            onChange={(e) => setPersonalInfo({...personalInfo, phone: e.target.value})}
            placeholder="+1 (555) 123-4567"
            className="h-12 bg-input border-border text-foreground focus:border-primary"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="address" className="text-sm font-semibold text-muted-foreground">
            Address
          </Label>
          <Input
            id="address"
            value={personalInfo.address}
            onChange={(e) => setPersonalInfo({...personalInfo, address: e.target.value})}
            placeholder="City, State, Country"
            className="h-12 bg-input border-border text-foreground focus:border-primary"
          />
        </div>
      </div>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="linkedin" className="text-sm font-semibold text-muted-foreground">
            LinkedIn
          </Label>
          <Input
            id="linkedin"
            value={personalInfo.linkedin}
            onChange={(e) => setPersonalInfo({...personalInfo, linkedin: e.target.value})}
            placeholder="linkedin.com/in/johndoe"
            className="h-12 bg-input border-border text-foreground focus:border-primary"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="website" className="text-sm font-semibold text-muted-foreground">
            Website/Portfolio
          </Label>
          <Input
            id="website"
            value={personalInfo.website}
            onChange={(e) => setPersonalInfo({...personalInfo, website: e.target.value})}
            placeholder="johndoe.com"
            className="h-12 bg-input border-border text-foreground focus:border-primary"
          />
        </div>
      </div>
    </div>
  );

  const renderSummarySection = () => (
    <div className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="summary" className="text-sm font-semibold text-muted-foreground flex items-center gap-2">
          <MessageSquare className="w-4 h-4 text-primary" />
          Professional Summary
        </Label>
        <Textarea
          id="summary"
          value={summary}
          onChange={(e) => setSummary(e.target.value)}
          placeholder="Write a compelling summary that highlights your key achievements, skills, and career goals..."
          className="min-h-[120px] bg-input border-border text-foreground focus:border-primary"
          rows={6}
        />
        <p className="text-sm text-muted-foreground">
          Tip: Keep it concise (2-3 sentences) and focus on what makes you unique
        </p>
      </div>
    </div>
  );

  const renderEducationSection = () => (
    <div className="space-y-6">
      {education.map((edu, index) => (
        <Card key={edu.id} className="bg-card text-card-foreground border-border border-l-4 border-l-accent">
          <CardHeader className="flex flex-row items-center justify-between pb-4">
            <CardTitle className="text-lg text-card-foreground">
              Education {index + 1}
            </CardTitle>
            {education.length > 1 && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => removeEducation(edu.id)}
                className="text-destructive hover:text-destructive/90 hover:bg-destructive/10"
              >
                <Minus className="w-4 h-4" />
              </Button>
            )}
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-sm font-semibold text-muted-foreground">Institution</Label>
                <Input
                  value={edu.institution}
                  onChange={(e) => updateEducation(edu.id, 'institution', e.target.value)}
                  placeholder="University of California"
                  className="bg-input border-border text-foreground"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-sm font-semibold text-muted-foreground">Degree</Label>
                <Input
                  value={edu.degree}
                  onChange={(e) => updateEducation(edu.id, 'degree', e.target.value)}
                  placeholder="Bachelor of Science"
                  className="bg-input border-border text-foreground"
                />
              </div>
            </div>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label className="text-sm font-semibold text-muted-foreground">Field of Study</Label>
                <Input
                  value={edu.field}
                  onChange={(e) => updateEducation(edu.id, 'field', e.target.value)}
                  placeholder="Computer Science"
                  className="bg-input border-border text-foreground"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-sm font-semibold text-muted-foreground">Start Date</Label>
                <Input
                  value={edu.startDate}
                  onChange={(e) => updateEducation(edu.id, 'startDate', e.target.value)}
                  placeholder="2020"
                  className="bg-input border-border text-foreground"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-sm font-semibold text-muted-foreground">End Date</Label>
                <Input
                  value={edu.endDate}
                  onChange={(e) => updateEducation(edu.id, 'endDate', e.target.value)}
                  placeholder="2024"
                  className="bg-input border-border text-foreground"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label className="text-sm font-semibold text-muted-foreground">GPA (Optional)</Label>
              <Input
                value={edu.gpa}
                onChange={(e) => updateEducation(edu.id, 'gpa', e.target.value)}
                placeholder="3.8"
                className="bg-input border-border text-foreground max-w-32"
              />
            </div>
          </CardContent>
        </Card>
      ))}
      <Button
        onClick={addEducation}
        variant="outline"
        className="w-full bg-card border-border text-foreground hover:bg-secondary"
      >
        <Plus className="w-4 h-4 mr-2" />
        Add Education
      </Button>
    </div>
  );

  const renderExperienceSection = () => (
    <div className="space-y-6">
      {experience.map((exp, index) => (
        <Card key={exp.id} className="bg-card text-card-foreground border-border border-l-4 border-l-primary">
          <CardHeader className="flex flex-row items-center justify-between pb-4">
            <CardTitle className="text-lg text-card-foreground">
              Experience {index + 1}
            </CardTitle>
            {experience.length > 1 && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => removeExperience(exp.id)}
                className="text-destructive hover:text-destructive/90 hover:bg-destructive/10"
              >
                <Minus className="w-4 h-4" />
              </Button>
            )}
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-sm font-semibold text-muted-foreground">Company</Label>
                <Input
                  value={exp.company}
                  onChange={(e) => updateExperience(exp.id, 'company', e.target.value)}
                  placeholder="Google Inc."
                  className="bg-input border-border text-foreground"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-sm font-semibold text-muted-foreground">Position</Label>
                <Input
                  value={exp.position}
                  onChange={(e) => updateExperience(exp.id, 'position', e.target.value)}
                  placeholder="Software Engineer"
                  className="bg-input border-border text-foreground"
                />
              </div>
            </div>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label className="text-sm font-semibold text-muted-foreground">Start Date</Label>
                <Input
                  value={exp.startDate}
                  onChange={(e) => updateExperience(exp.id, 'startDate', e.target.value)}
                  placeholder="Jan 2022"
                  className="bg-input border-border text-foreground"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-sm font-semibold text-muted-foreground">End Date</Label>
                <Input
                  value={exp.endDate}
                  onChange={(e) => updateExperience(exp.id, 'endDate', e.target.value)}
                  placeholder="Present"
                  disabled={exp.current}
                  className="bg-input border-border text-foreground"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-sm font-semibold text-muted-foreground">Current Role</Label>
                <input
                  type="checkbox"
                  checked={exp.current}
                  onChange={(e) => updateExperience(exp.id, 'current', e.target.checked)}
                  className="w-5 h-5 text-primary"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label className="text-sm font-semibold text-muted-foreground">Description</Label>
              <Textarea
                value={exp.description}
                onChange={(e) => updateExperience(exp.id, 'description', e.target.value)}
                placeholder="• Developed scalable web applications using React and Node.js&#10;• Led a team of 3 developers in implementing new features&#10;• Improved application performance by 40%"
                className="min-h-[100px] bg-input border-border text-foreground"
                rows={4}
              />
            </div>
          </CardContent>
        </Card>
      ))}
      <Button
        onClick={addExperience}
        variant="outline"
        className="w-full bg-card border-border text-foreground hover:bg-secondary"
      >
        <Plus className="w-4 h-4 mr-2" />
        Add Experience
      </Button>
    </div>
  );

  const renderSkillsSection = () => (
    <div className="space-y-6">
      <div className="grid gap-4">
        {skills.map((skill, index) => (
          <Card key={skill.id} className="bg-card text-card-foreground border-border border-l-4 border-l-accent">
            <CardContent className="p-4">
              <div className="flex items-center gap-4">
                <div className="flex-1 space-y-2">
                  <Label className="text-sm font-semibold text-muted-foreground">Skill Name</Label>
                  <Input
                    value={skill.name}
                    onChange={(e) => updateSkill(skill.id, 'name', e.target.value)}
                    placeholder="JavaScript"
                    className="bg-input border-border text-foreground"
                  />
                </div>
                <div className="w-40 space-y-2">
                  <Label className="text-sm font-semibold text-muted-foreground">Level</Label>
                  <select
                    value={skill.level}
                    onChange={(e) => updateSkill(skill.id, 'level', e.target.value)}
                    className="flex h-10 w-full items-center justify-between border border-border bg-input px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
                  >
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                    <option value="Expert">Expert</option>
                  </select>
                </div>
                {skills.length > 1 && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => removeSkill(skill.id)}
                    className="text-destructive hover:text-destructive/90 hover:bg-destructive/10"
                  >
                    <Minus className="w-4 h-4" />
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      <Button
        onClick={addSkill}
        variant="outline"
        className="w-full bg-card border-border text-foreground hover:bg-secondary"
      >
        <Plus className="w-4 h-4 mr-2" />
        Add Skill
      </Button>
    </div>
  );

  const renderCertificationsSection = () => (
    <div className="space-y-6">
      {certifications.map((cert, index) => (
        <Card key={cert.id} className="bg-card text-card-foreground border-border border-l-4 border-l-accent">
          <CardHeader className="flex flex-row items-center justify-between pb-4">
            <CardTitle className="text-lg text-card-foreground">
              Certification {index + 1}
            </CardTitle>
            {certifications.length > 1 && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => removeCertification(cert.id)}
                className="text-destructive hover:text-destructive/90 hover:bg-destructive/10"
              >
                <Minus className="w-4 h-4" />
              </Button>
            )}
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label className="text-sm font-semibold text-muted-foreground">Certification Name</Label>
                <Input
                  value={cert.name}
                  onChange={(e) => updateCertification(cert.id, 'name', e.target.value)}
                  placeholder="AWS Certified Solutions Architect"
                  className="bg-input border-border text-foreground"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-sm font-semibold text-muted-foreground">Issuing Organization</Label>
                <Input
                  value={cert.issuer}
                  onChange={(e) => updateCertification(cert.id, 'issuer', e.target.value)}
                  placeholder="Amazon Web Services"
                  className="bg-input border-border text-foreground"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-sm font-semibold text-muted-foreground">Date Obtained</Label>
                <Input
                  value={cert.date}
                  onChange={(e) => updateCertification(cert.id, 'date', e.target.value)}
                  placeholder="2023"
                  className="bg-input border-border text-foreground"
                />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
      <Button
        onClick={addCertification}
        variant="outline"
        className="w-full bg-card border-border text-foreground hover:bg-secondary"
      >
        <Plus className="w-4 h-4 mr-2" />
        Add Certification
      </Button>
    </div>
  );

  const renderProjectsSection = () => (
    <div className="space-y-6">
      {projects.map((project, index) => (
        <Card key={project.id} className="bg-card text-card-foreground border-border border-l-4 border-l-primary">
          <CardHeader className="flex flex-row items-center justify-between pb-4">
            <CardTitle className="text-lg text-card-foreground">
              Project {index + 1}
            </CardTitle>
            {projects.length > 1 && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => removeProject(project.id)}
                className="text-destructive hover:text-destructive/90 hover:bg-destructive/10"
              >
                <Minus className="w-4 h-4" />
              </Button>
            )}
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label className="text-sm font-semibold text-muted-foreground">Project Name</Label>
              <Input
                value={project.name}
                onChange={(e) => updateProject(project.id, 'name', e.target.value)}
                placeholder="E-commerce Platform"
                className="bg-input border-border text-foreground"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-sm font-semibold text-muted-foreground">Description</Label>
              <Textarea
                value={project.description}
                onChange={(e) => updateProject(project.id, 'description', e.target.value)}
                placeholder="Built a full-stack e-commerce platform with user authentication, payment processing, and real-time inventory management..."
                className="min-h-[100px] bg-input border-border text-foreground"
                rows={4}
              />
            </div>
            <div className="space-y-2">
              <Label className="text-sm font-semibold text-muted-foreground">Technologies Used</Label>
              <Input
                value={Array.isArray(project.technologies) ? project.technologies.join(', ') : project.technologies}
                onChange={(e) => updateProject(project.id, 'technologies', e.target.value.split(', ').filter(tech => tech.trim()))}
                placeholder="React, Node.js, MongoDB, Express"
                className="bg-input border-border text-foreground"
              />
              <p className="text-xs text-muted-foreground">Separate technologies with commas</p>
            </div>
          </CardContent>
        </Card>
      ))}
      <Button
        onClick={addProject}
        variant="outline"
        className="w-full bg-card border-border text-foreground hover:bg-secondary"
      >
        <Plus className="w-4 h-4 mr-2" />
        Add Project
      </Button>
    </div>
  );

  const renderDownloadSection = () => {
    const validateResumeData = () => {
      const errors = [];

      // Check required fields
      if (!personalInfo.fullName?.trim()) errors.push("Full name is required");
      if (!personalInfo.email?.trim()) errors.push("Email is required");
      if (!experience.some(exp => exp.company?.trim() && exp.position?.trim())) {
        errors.push("At least one work experience is required");
      }
      if (!education.some(edu => edu.institution?.trim() && edu.degree?.trim())) {
        errors.push("At least one education entry is required");
      }
      if (!skills.some(skill => skill.name?.trim())) {
        errors.push("At least one skill is required");
      }

      return errors;
    };

    const validationErrors = validateResumeData();
    const isValid = validationErrors.length === 0;

    return (
      <div className="space-y-8">
        <div className="text-center">
          <div className="w-20 h-20 bg-primary text-primary-foreground flex items-center justify-center mx-auto mb-6 rounded-full">
            <Download className="w-10 h-10" />
          </div>
          <h3 className="text-2xl font-bold text-foreground mb-4">Download Your Resume</h3>
          <p className="text-muted-foreground mb-8">
            Export your professional resume in high-quality PDF format, optimized for ATS systems.
          </p>
        </div>

        {/* Resume Score Display */}
        <Card className="bg-card text-card-foreground border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-primary" />
              Resume Quality Check
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-medium">Overall Score</span>
              <span className={`text-2xl font-bold ${
                resumeScore >= 85 ? 'text-green-500' :
                resumeScore >= 70 ? 'text-yellow-500' : 'text-red-500'
              }`}>
                {resumeScore}%
              </span>
            </div>
            <div className="w-full bg-secondary h-2 rounded-full overflow-hidden">
              <div
                className={`h-full transition-all duration-1000 ${
                  resumeScore >= 85 ? 'bg-green-500' :
                  resumeScore >= 70 ? 'bg-yellow-500' : 'bg-red-500'
                }`}
                style={{ width: `${resumeScore}%` }}
              />
            </div>
            {scoreDetails && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowScoreDetails(true)}
                className="mt-3 text-primary hover:text-primary"
              >
                <Eye className="w-4 h-4 mr-2" />
                View Detailed Analysis
              </Button>
            )}
          </CardContent>
        </Card>

        {/* Validation Status */}
        <Card className="bg-card text-card-foreground border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-primary" />
              Validation Status
            </CardTitle>
          </CardHeader>
          <CardContent>
            {isValid ? (
              <div className="flex items-center gap-2 text-green-500">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-sm font-medium">Resume is ready for download</span>
              </div>
            ) : (
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-yellow-500 mb-3">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                  <span className="text-sm font-medium">Please complete the following:</span>
                </div>
                <ul className="space-y-1">
                  {validationErrors.map((error, index) => (
                    <li key={index} className="text-sm text-muted-foreground flex items-center gap-2">
                      <span className="text-destructive">•</span>
                      {error}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Download Options */}
        <Card className="bg-card text-card-foreground border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Download className="w-5 h-5 text-primary" />
              Download Options
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4">
              <Button
                onClick={handleGeneratePDF}
                disabled={isGeneratingPDF || !isValid}
                className="w-full h-12 bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
              >
                {isGeneratingPDF ? (
                  <>
                    <RefreshCw className="w-5 h-5 mr-2 animate-spin" />
                    Generating PDF...
                  </>
                ) : (
                  <>
                    <Download className="w-5 h-5 mr-2" />
                    Download PDF Resume
                  </>
                )}
              </Button>

              <div className="text-center">
                <p className="text-xs text-muted-foreground">
                  Template: <span className="font-semibold text-primary">
                    {templates.find(t => t.id === selectedTemplate)?.name || 'Modern'}
                  </span>
                </p>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="pt-4 border-t border-border">
              <p className="text-sm font-medium text-muted-foreground mb-3">Quick Actions</p>
              <div className="grid grid-cols-2 gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleSaveDraft}
                  disabled={isSaving}
                  className="text-xs"
                >
                  {isSaving ? (
                    <RefreshCw className="w-3 h-3 mr-1 animate-spin" />
                  ) : (
                    <Save className="w-3 h-3 mr-1" />
                  )}
                  Save Draft
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setActiveSection('templates')}
                  className="text-xs"
                >
                  <Palette className="w-3 h-3 mr-1" />
                  Change Template
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tips */}
        <Card className="bg-card text-card-foreground border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-primary" />
              Pro Tips
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-primary">•</span>
                <span>Aim for a score of 85+ for better ATS compatibility</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary">•</span>
                <span>Use action verbs and quantify achievements in experience</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary">•</span>
                <span>Keep your resume to 1-2 pages maximum</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary">•</span>
                <span>Tailor your resume for each job application</span>
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>
    );
  };

  const renderTemplatesSection = () => (
    <div className="bg-background py-16">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-primary text-primary-foreground mb-6">
            <FileText className="w-6 h-6" />
          </div>

          <h3 className="text-4xl font-bold text-foreground mb-4">
            Professional Resume Templates
          </h3>

          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Choose from our collection of ATS-friendly, professionally designed templates.
            Each template is optimized for modern hiring practices.
          </p>

          {/* Active Template Indicator */}
          <div className="inline-flex items-center gap-3 bg-card px-6 py-3 border border-border">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-primary"></div>
              <span className="text-sm font-medium text-card-foreground">Active Template:</span>
            </div>
            <span className="text-sm font-semibold text-primary">
              {templates.find(t => t.id === selectedTemplate)?.name || 'None selected'}
            </span>
          </div>
        </div>

        {/* Templates Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {templates.map((template) => (
            <Card
              key={template.id}
              className={`group relative bg-card transition-all duration-300 cursor-pointer hover:shadow-xl hover:scale-[1.02] ${
                selectedTemplate === template.id
                  ? 'border-primary shadow-lg ring-2 ring-primary/30'
                  : 'border-border hover:border-primary/60'
              }`}
              onClick={() => {
                setSelectedTemplate(template.id);
                toast({
                  title: "✨ Template Selected",
                  description: `Switched to ${template.name} template!`,
                  duration: 2000
                });
              }}
            >
              {/* Template Preview */}
              <div className="relative h-[400px] bg-gradient-to-br from-secondary to-muted overflow-hidden">
                <div className="absolute inset-0 flex items-start justify-center p-6 pt-8">
                  <div className="scale-[0.65] origin-top transform">
                    <div
                      className="relative shadow-2xl"
                      style={{
                        width: '380px',
                        height: '480px',
                        backgroundColor: '#FFFFFF',
                        overflow: 'hidden',
                        fontSize: '11px',
                        borderRadius: '2px'
                      }}
                    >
                      {(() => {
                        try {
                          const TemplateComponent = template.component;
                          return (
                            <TemplateComponent
                              personalInfo={{
                                fullName: "Alex Johnson",
                                email: "alex.johnson@email.com",
                                phone: "+1 (555) 987-6543",
                                address: "San Francisco, CA",
                                linkedin: "linkedin.com/in/alexjohnson",
                                website: "alexjohnson.dev"
                              }}
                              education={[{
                                id: "1",
                                institution: "Stanford University",
                                degree: "Master of Science",
                                field: "Computer Science",
                                startDate: "2020",
                                endDate: "2022",
                                gpa: "3.9"
                              }]}
                              experience={[{
                                id: "1",
                                company: "Meta",
                                position: "Senior Software Engineer",
                                startDate: "2022",
                                current: true,
                                description: "• Architected scalable systems serving 100M+ users\n• Led cross-functional team of 8 engineers\n• Improved performance by 45% through optimization"
                              }]}
                              skills={[
                                { id: "1", name: "JavaScript", level: "Expert" },
                                { id: "2", name: "React", level: "Expert" },
                                { id: "3", name: "Python", level: "Advanced" },
                                { id: "4", name: "AWS", level: "Advanced" }
                              ]}
                              summary="Results-driven software engineer with 4+ years building scalable web applications. Expert in modern JavaScript frameworks and cloud technologies."
                              certifications={[{
                                id: "1",
                                name: "AWS Solutions Architect",
                                issuer: "Amazon",
                                date: "2023"
                              }]}
                              projects={[{
                                id: "1",
                                name: "Social Media Platform",
                                description: "Built real-time social platform with 50K+ users",
                                technologies: ["React", "Node.js", "MongoDB"]
                              }]}
                            />
                          );
                        } catch (error) {
                          console.error('Template preview error:', error);
                          return (
                            <div className="flex items-center justify-center w-full h-full bg-gradient-to-br from-secondary to-muted">
                              <div className="text-center p-8">
                                <div className="w-16 h-16 bg-primary text-primary-foreground flex items-center justify-center mx-auto mb-4 rounded-full">
                                  <FileText className="w-8 h-8" />
                                </div>
                                <h4 className="font-semibold text-foreground mb-2">{template.name}</h4>
                                <p className="text-sm text-muted-foreground">Preview Loading...</p>
                              </div>
                            </div>
                          );
                        }
                      })()}
                    </div>
                  </div>
                </div>

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-background/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="bg-card px-6 py-3 border border-border shadow-lg rounded-sm">
                    <span className="text-card-foreground font-semibold text-sm">
                      {selectedTemplate === template.id ? (
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-primary rounded-full"></div>
                          Currently Selected
                        </div>
                      ) : (
                        'Click to Select'
                      )}
                    </span>
                  </div>
                </div>

                {/* Selected Badge */}
                {selectedTemplate === template.id && (
                  <div className="absolute top-4 right-4 bg-primary text-primary-foreground px-3 py-1 text-xs font-bold tracking-wide shadow-lg">
                    ACTIVE
                  </div>
                )}
              </div>

              {/* Template Info */}
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <h4 className="font-bold text-lg text-card-foreground">{template.name}</h4>
                  {selectedTemplate === template.id && (
                    <Badge className="bg-primary text-primary-foreground">Selected</Badge>
                  )}
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">{template.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">ATS-Optimized</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 px-3 text-xs hover:bg-primary hover:text-primary-foreground"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedTemplate(template.id);
                    }}
                  >
                    {selectedTemplate === template.id ? 'Selected' : 'Select'}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-background border-b border-border">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-primary text-primary-foreground flex items-center justify-center">
                  <FileText className="w-5 h-5" />
                </div>
                <span className="text-xl font-bold text-foreground">CareerCraft</span>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <Button
                onClick={loadSampleData}
                variant="outline"
                size="sm"
                disabled={isLoadingSample}
                className="border-border text-foreground hover:bg-secondary"
              >
                {isLoadingSample ? <RefreshCw className="w-4 h-4 mr-2 animate-spin" /> : <RefreshCw className="w-4 h-4 mr-2" />}
                Load Sample Data
              </Button>
              <Button
                onClick={handleSaveDraft}
                variant="outline" 
                size="sm"
                disabled={isSaving}
                className="border-primary text-primary hover:bg-secondary"
              >
                {isSaving ? <RefreshCw className="w-4 h-4 mr-2 animate-spin" /> : <Save className="w-4 h-4 mr-2" />}
                {isSaving ? 'Saving...' : 'Save Draft'}
              </Button>
              <Button
                onClick={handleGeneratePDF}
                variant="default"
                size="sm"
                disabled={isGeneratingPDF}
                className="bg-primary text-primary-foreground hover:bg-secondary"
              >
                {isGeneratingPDF ? <RefreshCw className="w-4 h-4 mr-2 animate-spin" /> : <Download className="w-4 h-4 mr-2" />}
                {isGeneratingPDF ? 'Generating...' : 'Download PDF'}
              </Button>
              <Button variant="ghost" size="sm" onClick={() => navigate("/dashboard")} className="text-foreground hover:bg-secondary">
                <Home className="w-4 h-4 mr-2" />
                Dashboard
              </Button>
              <Button variant="ghost" size="sm" onClick={logout} className="text-foreground hover:text-destructive hover:bg-destructive/10">
                <LogOut className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="flex min-h-screen">
        {/* Sidebar */}
        <div className="w-64 bg-secondary border-r border-border p-6">
          <div className="space-y-6">
            {/* Score Card */}
            <Card className="bg-card text-card-foreground border-border">
              <CardHeader className="pb-4">
                <CardTitle className="text-lg flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-primary" />
                  Resume Score
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <div className="relative inline-flex items-center justify-center w-32 h-32 mb-6">
                    {/* Background circle */}
                    <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 100 100">
                      <circle
                        cx="50"
                        cy="50"
                        r="45"
                        stroke="currentColor"
                        strokeWidth="8"
                        fill="transparent"
                        className="text-border"
                      />
                      {/* Progress circle */}
                      <circle
                        cx="50"
                        cy="50"
                        r="45"
                        stroke="currentColor"
                        strokeWidth="8"
                        fill="transparent"
                        strokeDasharray={`${2 * Math.PI * 45}`}
                        strokeDashoffset={`${2 * Math.PI * 45 * (1 - resumeScore / 100)}`}
                        className={`transition-all duration-1000 ease-out ${
                          resumeScore >= 85 ? 'score-excellent' :
                          resumeScore >= 70 ? 'score-good' : 'score-poor'
                        }`}
                        strokeLinecap="round"
                      />
                    </svg>
                    {/* Score text */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className={`text-3xl font-bold ${
                        resumeScore >= 85 ? 'score-excellent' :
                        resumeScore >= 70 ? 'score-good' : 'score-poor'
                      }`}>
                        {resumeScore}
                      </span>
                      <span className="text-xs text-muted-foreground font-medium">/ 100</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <p className={`text-sm font-semibold ${
                      resumeScore >= 85 ? 'score-excellent' :
                      resumeScore >= 70 ? 'score-good' : 'score-poor'
                    }`}>
                      {resumeScore >= 85 ? 'Excellent Resume' : resumeScore >= 70 ? 'Good Resume' : 'Needs Improvement'}
                    </p>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {resumeScore >= 85 ? 'Your resume meets industry standards and is highly likely to pass ATS screening.' :
                       resumeScore >= 70 ? 'Your resume is well-structured but could benefit from some improvements.' :
                       'Consider adding more relevant content and improving the structure.'}
                    </p>
                  </div>
                  {isCalculatingScore && (
                    <div className="flex items-center justify-center gap-2 mt-3">
                      <div className="loading-spinner"></div>
                      <p className="text-xs text-muted-foreground">Calculating score...</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Navigation */}
            <div className="space-y-2">
              {sections.map((section) => {
                const IconComponent = section.icon;
                return (
                  <button
                    key={section.id}
                    onClick={() => setActiveSection(section.id)}
                    className={`nav-button ${
                      activeSection === section.id ? 'nav-button-active' : ''
                    }`}
                  >
                    <IconComponent className="w-4 h-4" />
                    {section.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex">
          <div className="flex-1 p-8">
            <div className="max-w-4xl mx-auto">
              <div className="mb-8">
                <h2 className="text-3xl font-bold text-foreground mb-2">
                  {sections.find(s => s.id === activeSection)?.label}
                </h2>
                <p className="text-muted-foreground">
                  {activeSection === 'personal' && 'Add your basic contact information and personal details.'}
                  {activeSection === 'summary' && 'Write a compelling professional summary that highlights your key achievements.'}
                  {activeSection === 'education' && 'List your educational background, degrees, and academic achievements.'}
                  {activeSection === 'experience' && 'Describe your work experience, responsibilities, and accomplishments.'}
                  {activeSection === 'skills' && 'Add your technical and professional skills with proficiency levels.'}
                  {activeSection === 'certifications' && 'Include relevant certifications and professional credentials.'}
                  {activeSection === 'projects' && 'Showcase your projects, side work, and portfolio pieces.'}
                  {activeSection === 'templates' && 'Choose a professional template that best fits your style and industry.'}
                </p>
              </div>

              {activeSection === 'personal' && renderPersonalSection()}
              {activeSection === 'summary' && renderSummarySection()}
              {activeSection === 'education' && renderEducationSection()}
              {activeSection === 'experience' && renderExperienceSection()}
              {activeSection === 'skills' && renderSkillsSection()}
              {activeSection === 'certifications' && renderCertificationsSection()}
              {activeSection === 'projects' && renderProjectsSection()}
              {activeSection === 'templates' && renderTemplatesSection()}
              {activeSection === 'download' && renderDownloadSection()}
            </div>
          </div>

          {/* Preview Panel */}
          {!showPreview && (
            <div className="w-96 bg-card border-l border-border p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-card-foreground">Live Preview</h3>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowPreview(true)}
                  className="border-border text-foreground hover:bg-secondary"
                >
                  <Eye className="w-4 h-4 mr-2" />
                  Full Preview
                </Button>
              </div>
              
              <div className="bg-white border border-border overflow-auto max-h-[600px] shadow-lg">
                <div className="scale-[0.6] origin-top-left" style={{ width: '166.67%', height: 'auto' }}>
                  {(() => {
                    try {
                      const TemplateComponent = templates.find(t => t.id === selectedTemplate)?.component || TemplateModern;

                      // Provide default data if fields are empty
                      const previewPersonalInfo = {
                        fullName: personalInfo.fullName || "Your Name",
                        email: personalInfo.email || "your.email@example.com",
                        phone: personalInfo.phone || "+1 (555) 123-4567",
                        address: personalInfo.address || "Your City, State",
                        linkedin: personalInfo.linkedin || "linkedin.com/in/yourname",
                        website: personalInfo.website || "yourwebsite.com"
                      };

                      const previewEducation = education.length > 0 && education[0].institution ? education : [
                        {
                          id: "preview-1",
                          institution: "Your University",
                          degree: "Your Degree",
                          field: "Your Field of Study",
                          startDate: "2020",
                          endDate: "2024",
                          gpa: "3.8"
                        }
                      ];

                      const previewExperience = experience.length > 0 && experience[0].company ? experience : [
                        {
                          id: "preview-1",
                          company: "Your Company",
                          position: "Your Position",
                          startDate: "2022",
                          endDate: "",
                          current: true,
                          description: "• Add your key achievements and responsibilities\n• Use bullet points to highlight your impact\n• Include metrics and results when possible"
                        }
                      ];

                      const previewSkills = skills.length > 0 && skills[0].name ? skills : [
                        { id: "preview-1", name: "Skill 1", level: "Advanced" },
                        { id: "preview-2", name: "Skill 2", level: "Expert" },
                        { id: "preview-3", name: "Skill 3", level: "Intermediate" }
                      ];

                      const previewSummary = summary || "Professional summary highlighting your key achievements, skills, and career objectives. This section should be concise and compelling.";

                      const previewCertifications = certifications.length > 0 && certifications[0].name ? certifications : [];
                      const previewProjects = projects.length > 0 && projects[0].name ? projects : [];

                      return (
                        <TemplateComponent
                          personalInfo={previewPersonalInfo}
                          education={previewEducation}
                          experience={previewExperience}
                          skills={previewSkills}
                          summary={previewSummary}
                          certifications={previewCertifications}
                          projects={previewProjects}
                        />
                      );
                    } catch (error) {
                      console.error('Preview error:', error);
                      return (
                        <div className="bg-white border border-border p-8 text-center min-h-[400px] flex flex-col items-center justify-center">
                          <div className="w-16 h-16 bg-secondary flex items-center justify-center mx-auto mb-4">
                            <FileText className="w-8 h-8 text-muted-foreground" />
                          </div>
                          <p className="text-muted-foreground mb-2">Preview Error</p>
                          <p className="text-xs text-muted-foreground">Unable to load template preview</p>
                        </div>
                      );
                    }
                  })()}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Full Preview Modal */}
      {showPreview && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-card border border-border p-6 max-w-5xl max-h-[90vh] overflow-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-card-foreground">Resume Preview</h3>
              <Button
                variant="outline"
                onClick={() => setShowPreview(false)}
                className="border-border text-foreground hover:bg-secondary"
              >
                Close
              </Button>
            </div>
            
            <div className="bg-white p-8 min-h-[800px]">
              {(() => {
                try {
                  const TemplateComponent = templates.find(t => t.id === selectedTemplate)?.component || TemplateModern;

                  // Provide default data if fields are empty
                  const previewPersonalInfo = {
                    fullName: personalInfo.fullName || "Your Name",
                    email: personalInfo.email || "your.email@example.com",
                    phone: personalInfo.phone || "+1 (555) 123-4567",
                    address: personalInfo.address || "Your City, State",
                    linkedin: personalInfo.linkedin || "linkedin.com/in/yourname",
                    website: personalInfo.website || "yourwebsite.com"
                  };

                  const previewEducation = education.length > 0 && education[0].institution ? education : [
                    {
                      id: "preview-1",
                      institution: "Your University",
                      degree: "Your Degree",
                      field: "Your Field of Study",
                      startDate: "2020",
                      endDate: "2024",
                      gpa: "3.8"
                    }
                  ];

                  const previewExperience = experience.length > 0 && experience[0].company ? experience : [
                    {
                      id: "preview-1",
                      company: "Your Company",
                      position: "Your Position",
                      startDate: "2022",
                      endDate: "",
                      current: true,
                      description: "• Add your key achievements and responsibilities\n• Use bullet points to highlight your impact\n• Include metrics and results when possible"
                    }
                  ];

                  const previewSkills = skills.length > 0 && skills[0].name ? skills : [
                    { id: "preview-1", name: "Skill 1", level: "Advanced" },
                    { id: "preview-2", name: "Skill 2", level: "Expert" },
                    { id: "preview-3", name: "Skill 3", level: "Intermediate" }
                  ];

                  const previewSummary = summary || "Professional summary highlighting your key achievements, skills, and career objectives. This section should be concise and compelling.";

                  const previewCertifications = certifications.length > 0 && certifications[0].name ? certifications : [];
                  const previewProjects = projects.length > 0 && projects[0].name ? projects : [];

                  return (
                    <TemplateComponent
                      personalInfo={previewPersonalInfo}
                      education={previewEducation}
                      experience={previewExperience}
                      skills={previewSkills}
                      summary={previewSummary}
                      certifications={previewCertifications}
                      projects={previewProjects}
                    />
                  );
                } catch (error) {
                  console.error('Preview error:', error);
                  return (
                    <div className="bg-white p-8 text-center min-h-[400px] flex flex-col items-center justify-center">
                      <div className="w-16 h-16 bg-secondary flex items-center justify-center mx-auto mb-4">
                        <FileText className="w-8 h-8 text-muted-foreground" />
                      </div>
                      <p className="text-muted-foreground mb-2">Preview Error</p>
                      <p className="text-xs text-muted-foreground">Unable to load template preview</p>
                    </div>
                  );
                }
              })()}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
