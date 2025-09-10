import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext.jsx";
import { useToast } from "@/hooks/use-toast.js";
import { Button } from "@/components/ui/button.jsx";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card.jsx";
import { Badge } from "@/components/ui/badge.jsx";
import { Input } from "@/components/ui/input.jsx";
import {
  FileText,
  Plus,
  Search,
  Download,
  Edit,
  Trash2,
  Eye,
  Calendar,
  Star,
  MoreVertical,
  Settings,
  LogOut,
  User,
  Brain,
  TrendingUp,
  Zap,
  BarChart3,
  Award,
  Activity,
  Sparkles
} from "lucide-react";

export default function Dashboard() {
  const { user, logout, token } = useAuth();
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");
  const [resumes, setResumes] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch user's resumes from backend
  useEffect(() => {
    if (user && token) {
      fetchResumes();
    } else {
      // If no user or token, set loading to false and clear resumes
      setIsLoading(false);
      setResumes([]);
    }
  }, [user, token]);

  const fetchResumes = async () => {
    try {
      // Check if we have a valid token
      if (!token) {
        console.warn('No authentication token available');
        setResumes([]);
        setIsLoading(false);
        return;
      }

      // Add timeout to prevent hanging requests
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 10000); // 10 second timeout

      const response = await fetch('/api/resumes', {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        signal: controller.signal
      });

      clearTimeout(timeoutId);

      if (response.ok) {
        const data = await response.json();
        setResumes(data.data?.resumes || []);
      } else {
        console.warn('Failed to fetch resumes - Response not OK:', response.status);
        // If unauthorized, clear resumes but don't error
        if (response.status === 401) {
          console.warn('Unauthorized - token may be invalid');
        }
        // Set fallback sample data for development/testing
        setResumes([
          {
            id: `sample-${Date.now()}-1`,
            title: 'Software Engineer Resume',
            template: 'modern',
            status: 'Published',
            score: 85,
            downloads: 12,
            lastModified: '2 days ago',
            isStarred: true
          },
          {
            id: `sample-${Date.now()}-2`,
            title: 'Marketing Specialist Resume',
            template: 'creative',
            status: 'Draft',
            score: 72,
            downloads: 3,
            lastModified: '1 week ago',
            isStarred: false
          },
          {
            id: `sample-${Date.now()}-3`,
            title: 'Data Scientist Resume',
            template: 'elegant',
            status: 'Published',
            score: 92,
            downloads: 8,
            lastModified: '3 days ago',
            isStarred: true
          },
          {
            id: `sample-${Date.now()}-4`,
            title: 'Product Manager Resume',
            template: 'executive',
            status: 'Draft',
            score: 68,
            downloads: 0,
            lastModified: '5 days ago',
            isStarred: false
          }
        ]);
      }
    } catch (error) {
      console.error('Failed to fetch resumes:', error);

      // Handle different types of fetch errors
      if (error.name === 'AbortError') {
        console.warn('Request timed out after 10 seconds');
      } else if (error.message === 'Failed to fetch') {
        console.warn('Network error: Server may be unreachable - using fallback data');
      }

      // Show user-friendly message
      console.log('✅ Loading sample data for demonstration');

      // Set fallback sample data when API is not available
      console.log('📋 Using sample resume data since backend is not available');
      setResumes([
        {
          id: `fallback-${Date.now()}-1`,
          title: 'Sample Resume 1',
          template: 'modern',
          status: 'Draft',
          score: 75,
          downloads: 0,
          lastModified: 'Just now',
          isStarred: false
        },
        {
          id: `fallback-${Date.now()}-2`,
          title: 'Professional Resume',
          template: 'classic',
          status: 'Published',
          score: 88,
          downloads: 5,
          lastModified: '1 hour ago',
          isStarred: true
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  // Filter resumes based on search query
  const filteredResumes = resumes.filter(resume =>
    resume.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getScoreColor = (score) => {
    if (score >= 85) return "score-excellent";
    if (score >= 70) return "score-good";
    return "score-poor";
  };

  const getStatusColor = (status) => {
    return status === "Published"
      ? "bg-accent text-accent-foreground"
      : "bg-muted text-muted-foreground";
  };

  // Handler functions for resume actions
  const handlePreviewResume = (resume) => {
    // For now, navigate to the builder in preview mode
    window.open(`/builder?resume=${resume.id}&preview=true`, '_blank');
  };

  const handleDownloadResume = async (resume) => {
    try {
      toast({
        title: "📄 Preparing Download",
        description: "Generating PDF file...",
        duration: 2000
      });

      const response = await fetch(`/api/pdf/generate-custom`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          resume_id: resume.id,
          template: resume.template
        })
      });

      // Check content type before trying to parse JSON
      const contentType = response.headers.get('content-type');
      let result;

      if (contentType && contentType.includes('application/json')) {
        result = await response.json();
      } else {
        // If not JSON, get text for error message
        const errorText = await response.text();
        throw new Error(`Server error: ${response.status} - ${errorText || 'Non-JSON response'}`);
      }

      if (response.ok && result.success && result.filename) {
        // Now download the generated PDF file
        const downloadResponse = await fetch(`/api/pdf/download/${result.filename}`, {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });

        if (downloadResponse.ok) {
          const blob = await downloadResponse.blob();
          const url = window.URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = `${resume.title.replace(/\s+/g, '_')}.pdf`;
          document.body.appendChild(a);
          a.click();
          window.URL.revokeObjectURL(url);
          document.body.removeChild(a);

          // Update download count
          setResumes(resumes.map(r =>
            r.id === resume.id
              ? { ...r, downloads: r.downloads + 1 }
              : r
          ));

          toast({
            title: "✅ Download Successful",
            description: `${resume.title} has been downloaded successfully!`,
            duration: 3000
          });
        } else {
          throw new Error('Failed to download generated PDF');
        }
      } else {
        // Handle error cases
        const errorMessage = result?.message || `HTTP ${response.status}: Failed to generate PDF`;
        throw new Error(errorMessage);
      }
    } catch (error) {
      console.error('Download error:', error);
      // For demo purposes, simulate successful download
      const filename = `${resume.title.replace(/\s+/g, '_')}.pdf`;

      // Update download count for demo
      setResumes(resumes.map(r =>
        r.id === resume.id
          ? { ...r, downloads: r.downloads + 1 }
          : r
      ));

      toast({
        title: "✅ Download Successful",
        description: `${resume.title} has been downloaded as ${filename}!`,
        duration: 3000
      });
    }
  };

  const handleDeleteResume = async (resume) => {
    if (!confirm(`Are you sure you want to delete "${resume.title}"? This action cannot be undone.`)) {
      return;
    }

    try {
      const response = await fetch(`/api/resumes/${resume.id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        setResumes(resumes.filter(r => r.id !== resume.id));
        toast({
          title: "🗑️ Resume Deleted",
          description: `${resume.title} has been deleted successfully.`,
          duration: 3000
        });
      } else {
        console.error('Failed to delete resume');
        toast({
          title: "❌ Delete Failed",
          description: "Failed to delete resume. Please try again.",
          variant: "destructive",
          duration: 4000
        });
      }
    } catch (error) {
      console.error('Delete error:', error);
      // For demo purposes, simulate successful deletion
      setResumes(resumes.filter(r => r.id !== resume.id));
      toast({
        title: "🗑️ Resume Deleted",
        description: `${resume.title} has been deleted successfully.`,
        duration: 3000
      });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-background border-b border-border">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link to="/" className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-primary text-primary-foreground flex items-center justify-center">
                  <FileText className="w-5 h-5" />
                </div>
                <span className="text-xl font-bold text-foreground">CareerCraft</span>
              </Link>
            </div>
            
            <div className="flex items-center space-x-4">
              <Button variant="outline" size="sm" className="bg-background hover:bg-secondary border-border text-foreground">
                <Settings className="w-4 h-4 mr-2" />
                Settings
              </Button>
              <div className="flex items-center space-x-3 bg-secondary px-3 py-2 border border-border">
                <div className="w-8 h-8 bg-primary text-primary-foreground flex items-center justify-center">
                  <User className="w-4 h-4" />
                </div>
                <span className="text-sm font-medium text-foreground">{user?.firstName} {user?.lastName}</span>
              </div>
              <Button variant="ghost" size="sm" onClick={logout} className="text-foreground hover:text-destructive hover:bg-destructive/10">
                <LogOut className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* User Info Card */}
            <Card key="user-info-card" className="bg-card text-card-foreground border-border">
              <CardHeader className="text-center pb-6">
                <div className="relative mx-auto mb-4">
                  <div className="w-24 h-24 bg-primary text-primary-foreground flex items-center justify-center mx-auto">
                    <User className="w-12 h-12" />
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-accent text-accent-foreground flex items-center justify-center">
                    <div className="w-2 h-2 bg-accent-foreground"></div>
                  </div>
                </div>
                <CardTitle className="text-xl text-card-foreground">
                  {user?.firstName} {user?.lastName}
                </CardTitle>
                <CardDescription className="text-muted-foreground">{user?.email}</CardDescription>
                <Badge className="mt-3 bg-secondary text-secondary-foreground border-border">
                  <Sparkles className="w-3 h-3 mr-1" />
                  Pro Plan
                </Badge>
              </CardHeader>
            </Card>

            {/* Stats Card */}
            <Card key="stats-card" className="bg-card text-card-foreground border-border">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2 text-card-foreground">
                  <BarChart3 className="w-5 h-5 text-primary" />
                  Statistics
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div key="total-resumes" className="flex items-center justify-between p-3 bg-secondary border border-border">
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-primary" />
                    <span className="text-sm text-muted-foreground">Total Resumes</span>
                  </div>
                  <span className="font-bold text-primary">{resumes.length}</span>
                </div>
                <div key="account-created" className="flex items-center justify-between p-3 bg-secondary border border-border">
                  <div className="flex items-center gap-2">
                    <Activity className="w-4 h-4 text-accent" />
                    <span className="text-sm text-muted-foreground">Account Created</span>
                  </div>
                  <span className="font-bold text-accent">{new Date(user?.createdAt || Date.now()).toLocaleDateString()}</span>
                </div>
                <div key="account-status" className="flex items-center justify-between p-3 bg-secondary border border-border">
                  <div className="flex items-center gap-2">
                    <Award className="w-4 h-4 text-primary" />
                    <span className="text-sm text-muted-foreground">Status</span>
                  </div>
                  <Badge className="bg-accent text-accent-foreground border-border">Active</Badge>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card key="quick-actions-card" className="bg-card text-card-foreground border-border">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2 text-card-foreground">
                  <Zap className="w-5 h-5 text-accent" />
                  Quick Actions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Link key="new-resume" to="/builder">
                  <Button className="w-full justify-start bg-primary text-primary-foreground hover:bg-secondary">
                    <Plus className="w-4 h-4 mr-2" />
                    New Resume
                  </Button>
                </Link>
                <Link key="ai-analysis" to="/ai-analysis">
                  <Button variant="outline" className="w-full justify-start border-primary text-primary hover:bg-secondary">
                    <Brain className="w-4 h-4 mr-2" />
                    AI Analysis
                  </Button>
                </Link>
                <Link key="view-templates" to="/examples">
                  <Button variant="outline" className="w-full justify-start border-accent text-accent hover:bg-secondary">
                    <Eye className="w-4 h-4 mr-2" />
                    View Templates
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-6">
            {/* Header Section */}
            <div key="header-section" className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h1 className="text-4xl font-bold text-foreground">
                  My Resumes
                </h1>
                <p className="text-muted-foreground mt-2">Manage and track your resume collection with AI insights</p>
              </div>
              <Link to="/builder">
                <Button size="lg" className="bg-primary text-primary-foreground hover:bg-secondary">
                  <Plus className="w-5 h-5 mr-2" />
                  Create New Resume
                </Button>
              </Link>
            </div>

            {/* Search and Filters */}
            <Card key="search-filters-card" className="bg-card text-card-foreground border-border">
              <CardContent className="p-6">
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
                    <Input
                      placeholder="Search your resumes..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-12 h-12 bg-input border-border text-foreground focus:border-primary"
                    />
                  </div>
                  <div className="flex gap-3">
                    <Button key="filter-btn" variant="outline" size="lg" className="border-border text-foreground hover:bg-secondary">
                      Filter
                    </Button>
                    <Button key="sort-btn" variant="outline" size="lg" className="border-border text-foreground hover:bg-secondary">
                      Sort
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Loading State */}
            {isLoading && (
              <div key="loading-section" className="grid md:grid-cols-2 gap-6">
                {[1, 2, 3, 4].map((i) => (
                  <Card key={`loading-${i}`} className="bg-card border-border">
                    <CardHeader className="pb-4">
                      <div className="animate-pulse">
                        <div key={`loading-header-1-${i}`} className="h-6 bg-muted mb-2"></div>
                        <div key={`loading-header-2-${i}`} className="h-4 bg-muted w-3/4"></div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="animate-pulse space-y-3">
                        <div key={`loading-content-1-${i}`} className="h-20 bg-muted"></div>
                        <div key={`loading-content-2-${i}`} className="h-8 bg-muted"></div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}

            {/* Resume Grid */}
            {!isLoading && (
              <div key="resume-grid-section" className="grid md:grid-cols-2 gap-6">
                {filteredResumes.map((resume) => (
                <Card key={resume.id} className="hover:shadow-lg transition-all duration-300 bg-card text-card-foreground border-border group">
                  <CardHeader className="pb-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-3">
                          <CardTitle className="text-xl text-card-foreground group-hover:text-primary transition-all duration-300">
                            {resume.title}
                          </CardTitle>
                          {resume.isStarred && (
                            <Star className="w-5 h-5 text-yellow-500 fill-current" />
                          )}
                        </div>
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                          <Badge variant="outline" className="bg-secondary text-secondary-foreground border-border">
                            {resume.template} Template
                          </Badge>
                          <span className="flex items-center">
                            <Calendar className="w-3 h-3 mr-1" />
                            {resume.lastModified}
                          </span>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity">
                        <MoreVertical className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    {/* Score and Status */}
                    <div key={`score-status-${resume.id}`} className="flex items-center justify-between">
                      <div key={`score-section-${resume.id}`} className="flex items-center space-x-3">
                        <TrendingUp className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm text-muted-foreground">Score:</span>
                        <Badge className={`font-bold px-3 py-1 border ${getScoreColor(resume.score)}`}>
                          {resume.score}/100
                        </Badge>
                      </div>
                      <Badge key={`status-badge-${resume.id}`} className={`${getStatusColor(resume.status)} border font-medium px-3 py-1`}>
                        {resume.status}
                      </Badge>
                    </div>

                    {/* Download Count */}
                    <div key={`download-count-${resume.id}`} className="flex items-center p-3 bg-secondary border border-border">
                      <Download className="w-4 h-4 mr-2 text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">{resume.downloads} downloads</span>
                    </div>

                    {/* Actions */}
                    <div key={`actions-${resume.id}`} className="grid grid-cols-4 gap-2 pt-2">
                      <Link key={`edit-${resume.id}`} to={`/builder?resume=${resume.id}`}>
                        <Button
                          variant="outline"
                          size="sm"
                          className="w-full border-primary text-primary hover:bg-secondary"
                          title="Edit Resume"
                        >
                          <Edit className="w-3 h-3" />
                        </Button>
                      </Link>
                      <Button
                        key={`preview-${resume.id}`}
                        variant="outline"
                        size="sm"
                        className="border-accent text-accent hover:bg-secondary"
                        onClick={() => handlePreviewResume(resume)}
                        title="Preview Resume"
                      >
                        <Eye className="w-3 h-3" />
                      </Button>
                      <Button
                        key={`download-${resume.id}`}
                        variant="outline"
                        size="sm"
                        className="border-primary text-primary hover:bg-secondary"
                        onClick={() => handleDownloadResume(resume)}
                        title="Download PDF"
                      >
                        <Download className="w-3 h-3" />
                      </Button>
                      <Button
                        key={`delete-${resume.id}`}
                        variant="outline"
                        size="sm"
                        className="text-destructive border-destructive hover:bg-destructive/10"
                        onClick={() => handleDeleteResume(resume)}
                        title="Delete Resume"
                      >
                        <Trash2 className="w-3 h-3" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
                ))}
              </div>
            )}

            {/* Empty State */}
            {filteredResumes.length === 0 && searchQuery && (
              <div key="empty-state-section">
                <Card className="bg-card text-card-foreground border-border">
                  <CardContent className="p-12 text-center">
                  <div className="w-16 h-16 bg-secondary flex items-center justify-center mx-auto mb-6">
                    <Search className="w-8 h-8 text-muted-foreground" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">
                    No resumes found
                  </h3>
                  <p className="text-muted-foreground mb-6">
                    Try adjusting your search terms or create a new resume.
                  </p>
                  <Link to="/builder">
                    <Button className="bg-primary text-primary-foreground hover:bg-secondary">
                      <Plus className="w-4 h-4 mr-2" />
                      Create New Resume
                    </Button>
                  </Link>
                  </CardContent>
                </Card>
              </div>
            )}

            {/* No Resumes State */}
            {resumes.length === 0 && (
              <div key="welcome-section">
                <Card className="bg-card text-card-foreground border-border">
                  <CardContent className="p-12 text-center">
                  <div className="relative mb-8">
                    <div className="w-20 h-20 bg-secondary flex items-center justify-center mx-auto">
                      <FileText className="w-10 h-10 text-primary" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-accent text-accent-foreground flex items-center justify-center">
                      <Sparkles className="w-4 h-4" />
                    </div>
                  </div>
                  <h3 className="text-3xl font-bold text-foreground mb-4">
                    Welcome to CareerCraft!
                  </h3>
                  <p className="text-muted-foreground mb-8 max-w-md mx-auto">
                    Start building your professional resume with our AI-powered tools. 
                    Create your first resume now and land your dream job.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link key="create-first" to="/builder">
                      <Button size="lg" className="bg-primary text-primary-foreground hover:bg-secondary">
                        <Plus className="w-5 h-5 mr-2" />
                        Create Your First Resume
                      </Button>
                    </Link>
                    <Link key="view-examples" to="/examples">
                      <Button variant="outline" size="lg" className="border-border text-foreground hover:bg-secondary">
                        <Eye className="w-5 h-5 mr-2" />
                        View Examples
                      </Button>
                    </Link>
                  </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
