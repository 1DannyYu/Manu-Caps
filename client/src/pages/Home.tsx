/* Neo-Brutalist Tech Documentation Design
 * - Stark contrast, bold borders, asymmetric grids
 * - High-contrast monochrome with electric cyan and yellow accents
 * - Space Grotesk headings, IBM Plex Mono for technical content
 */

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Search, FileText, Presentation, BarChart3, Code, 
  Image, Video, Calendar, FolderOpen, Globe,
  Zap, Database, Lock, Cpu, Terminal, Sparkles,
  ArrowRight, CheckCircle2, ExternalLink
} from "lucide-react";
import { useState } from "react";

const capabilities = [
  {
    icon: Search,
    title: "Research & Information",
    description: "Search across web, news, academic sources, APIs, and datasets. Validate facts from multiple sources and conduct deep research with comprehensive synthesis.",
    features: ["Multi-source validation", "Fact checking", "Academic research", "API discovery"],
    color: "cyan"
  },
  {
    icon: FileText,
    title: "Document Creation",
    description: "Write comprehensive documents, multi-chapter articles, technical documentation, and creative content with proper citations and professional formatting.",
    features: ["Technical writing", "Creative writing", "Citations", "Markdown formatting"],
    color: "yellow"
  },
  {
    icon: Presentation,
    title: "Presentations",
    description: "Create professional slide decks in HTML or image mode. Integrate charts, visualizations, and media for data-heavy or visually stunning presentations.",
    features: ["HTML & image modes", "Data visualization", "Chart integration", "Media assets"],
    color: "cyan"
  },
  {
    icon: BarChart3,
    title: "Data Analysis",
    description: "Process structured data, perform statistical analysis, create visualizations, and work with spreadsheets using Python libraries like pandas and matplotlib.",
    features: ["Statistical analysis", "Data visualization", "Spreadsheet operations", "Python libraries"],
    color: "yellow"
  },
  {
    icon: Code,
    title: "Web Development",
    description: "Build static websites, full-stack applications, and mobile apps with React, TypeScript, TailwindCSS, databases, authentication, and external API integration.",
    features: ["Static & full-stack", "Mobile apps", "Database integration", "OAuth authentication"],
    color: "cyan"
  },
  {
    icon: Image,
    title: "Media Generation",
    description: "Generate images from text descriptions, edit existing images, create videos, generate audio, and convert text to speech with AI-powered tools.",
    features: ["Image generation", "Image editing", "Video creation", "Speech synthesis"],
    color: "yellow"
  },
  {
    icon: Terminal,
    title: "Programming & Automation",
    description: "Execute Python, Node.js, and shell scripts in a sandboxed environment. Automate workflows, solve problems, and integrate external APIs programmatically.",
    features: ["Code execution", "Workflow automation", "API integration", "Package installation"],
    color: "cyan"
  },
  {
    icon: Globe,
    title: "Browser Automation",
    description: "Navigate websites, fill forms, maintain login sessions, extract data, and assist with online transactions through automated browser control.",
    features: ["Web navigation", "Form submission", "Login management", "Data extraction"],
    color: "yellow"
  },
  {
    icon: FolderOpen,
    title: "File Operations",
    description: "Work with text, images, PDFs, Word, PowerPoint, Excel, and more. Convert between formats, extract text, manipulate PDFs, and render diagrams.",
    features: ["Multi-format support", "File conversion", "PDF processing", "Diagram rendering"],
    color: "cyan"
  },
  {
    icon: Calendar,
    title: "Task Scheduling",
    description: "Schedule tasks with cron expressions or fixed intervals. Set up one-time executions or recurring automated workflows for future execution.",
    features: ["Cron scheduling", "Interval scheduling", "One-time execution", "Automated workflows"],
    color: "yellow"
  }
];

const techStack = [
  { category: "System", items: ["Ubuntu 22.04", "Sudo access", "Internet access"] },
  { category: "Python", items: ["Python 3.11", "pandas, numpy", "matplotlib, seaborn", "beautifulsoup4, requests"] },
  { category: "Node.js", items: ["Node.js 22.13", "pnpm, yarn, npm", "React, TypeScript"] },
  { category: "Browser", items: ["Chromium stable", "Login persistence", "Cookie management"] }
];

const useCases = [
  {
    title: "Professional & Business",
    examples: ["Marketing materials", "Business reports", "Data analysis automation", "Internal tools", "Market research"]
  },
  {
    title: "Academic & Research",
    examples: ["Research papers", "Dataset analysis", "Information synthesis", "Educational materials"]
  },
  {
    title: "Creative Projects",
    examples: ["Website design", "Visual content", "Multimedia presentations", "Creative writing"]
  },
  {
    title: "Personal Productivity",
    examples: ["Task automation", "Activity scheduling", "Data organization", "Custom utilities"]
  }
];

export default function Home() {
  const [activeTab, setActiveTab] = useState<"capabilities" | "tech" | "use-cases">("capabilities");

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="border-b-4 border-foreground bg-card">
        <div className="container py-16 md:py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="mb-6 brutalist-border bg-secondary text-secondary-foreground px-4 py-2 text-sm font-mono">
                AUTONOMOUS AI AGENT
              </Badge>
              <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
                WHAT YOU CAN DO WITH MANUS
              </h1>
              <p className="text-lg md:text-xl font-mono mb-8 text-muted-foreground leading-relaxed">
                A general AI agent operating in a sandboxed virtual machine environment. 
                Handle complex tasks through iterative execution, leveraging tools and capabilities 
                to accomplish open-ended objectives.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button 
                  size="lg" 
                  className="brutalist-border brutalist-shadow bg-primary text-primary-foreground hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all font-mono uppercase tracking-wider"
                  onClick={() => window.scrollTo({ top: document.getElementById('capabilities')?.offsetTop, behavior: 'smooth' })}
                >
                  Explore Capabilities <ArrowRight className="ml-2" />
                </Button>
                <Button 
                  size="lg" 
                  variant="outline"
                  className="brutalist-border bg-card hover:bg-muted font-mono uppercase tracking-wider"
                  onClick={() => window.open('https://help.manus.im', '_blank')}
                >
                  Get Support <ExternalLink className="ml-2" />
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="brutalist-border brutalist-shadow-lg bg-card overflow-hidden">
                <img 
                  src="/images/UFsJmebVrK2K.jpg" 
                  alt="AI Technology Visualization"
                  className="w-full h-auto"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 brutalist-border brutalist-shadow bg-secondary p-6 max-w-xs hidden md:block">
                <p className="font-mono text-sm font-bold">
                  10+ CORE CAPABILITIES
                </p>
                <p className="font-mono text-xs mt-2">
                  From research to development, automation to creation
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="border-b-4 border-foreground bg-muted text-background">
        <div className="container py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold mb-2">10+</div>
              <div className="font-mono text-sm uppercase tracking-wider">Core Capabilities</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold mb-2">50+</div>
              <div className="font-mono text-sm uppercase tracking-wider">Features</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold mb-2">3</div>
              <div className="font-mono text-sm uppercase tracking-wider">Environments</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold mb-2">∞</div>
              <div className="font-mono text-sm uppercase tracking-wider">Possibilities</div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Tabs */}
      <section id="capabilities" className="border-b-4 border-foreground">
        <div className="container py-16">
          {/* Tab Navigation */}
          <div className="flex flex-wrap gap-4 mb-12">
            <Button
              onClick={() => setActiveTab("capabilities")}
              className={`brutalist-border font-mono uppercase tracking-wider ${
                activeTab === "capabilities" 
                  ? "bg-primary text-primary-foreground" 
                  : "bg-card text-foreground hover:bg-muted"
              }`}
            >
              <Zap className="mr-2" /> Capabilities
            </Button>
            <Button
              onClick={() => setActiveTab("tech")}
              className={`brutalist-border font-mono uppercase tracking-wider ${
                activeTab === "tech" 
                  ? "bg-primary text-primary-foreground" 
                  : "bg-card text-foreground hover:bg-muted"
              }`}
            >
              <Cpu className="mr-2" /> Tech Stack
            </Button>
            <Button
              onClick={() => setActiveTab("use-cases")}
              className={`brutalist-border font-mono uppercase tracking-wider ${
                activeTab === "use-cases" 
                  ? "bg-primary text-primary-foreground" 
                  : "bg-card text-foreground hover:bg-muted"
              }`}
            >
              <Sparkles className="mr-2" /> Use Cases
            </Button>
          </div>

          {/* Capabilities Tab */}
          {activeTab === "capabilities" && (
            <div className="grid md:grid-cols-2 gap-6">
              {capabilities.map((capability, index) => {
                const Icon = capability.icon;
                const isYellow = capability.color === "yellow";
                return (
                  <Card 
                    key={index}
                    className={`brutalist-border brutalist-shadow p-6 hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all ${
                      isYellow ? "bg-secondary" : "bg-card"
                    }`}
                  >
                    <div className="flex items-start gap-4 mb-4">
                      <div className={`brutalist-border p-3 ${isYellow ? "bg-card" : "bg-primary"}`}>
                        <Icon className={`w-6 h-6 ${isYellow ? "text-foreground" : "text-primary-foreground"}`} />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-bold mb-2">{capability.title}</h3>
                      </div>
                    </div>
                    <p className="font-mono text-sm mb-4 leading-relaxed">
                      {capability.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {capability.features.map((feature, idx) => (
                        <Badge 
                          key={idx} 
                          variant="outline" 
                          className={`brutalist-border font-mono text-xs ${
                            isYellow ? "bg-card" : "bg-background"
                          }`}
                        >
                          <CheckCircle2 className="w-3 h-3 mr-1" />
                          {feature}
                        </Badge>
                      ))}
                    </div>
                  </Card>
                );
              })}
            </div>
          )}

          {/* Tech Stack Tab */}
          {activeTab === "tech" && (
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {techStack.map((stack, index) => (
                <Card key={index} className="brutalist-border brutalist-shadow p-6 bg-card">
                  <h3 className="text-2xl font-bold mb-4 pb-2 border-b-4 border-foreground">
                    {stack.category}
                  </h3>
                  <ul className="space-y-2">
                    {stack.items.map((item, idx) => (
                      <li key={idx} className="font-mono text-sm flex items-start">
                        <span className="text-primary mr-2">▸</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </Card>
              ))}
            </div>
          )}

          {/* Use Cases Tab */}
          {activeTab === "use-cases" && (
            <div className="grid md:grid-cols-2 gap-6">
              {useCases.map((useCase, index) => (
                <Card key={index} className="brutalist-border brutalist-shadow p-6 bg-card">
                  <h3 className="text-2xl font-bold mb-4">{useCase.title}</h3>
                  <ul className="space-y-3">
                    {useCase.examples.map((example, idx) => (
                      <li key={idx} className="font-mono text-sm flex items-start">
                        <CheckCircle2 className="w-4 h-4 mr-2 mt-0.5 text-primary flex-shrink-0" />
                        {example}
                      </li>
                    ))}
                  </ul>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Key Features Section */}
      <section className="border-b-4 border-foreground bg-card">
        <div className="container py-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
            KEY FEATURES
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="brutalist-border brutalist-shadow p-8 bg-background">
              <Lock className="w-12 h-12 mb-4 text-primary" />
              <h3 className="text-2xl font-bold mb-3">Security & Privacy</h3>
              <p className="font-mono text-sm leading-relaxed">
                Sandboxed environment prevents interference and enforces security. 
                Clean workspace with secure handling of user data and credentials.
              </p>
            </div>
            <div className="brutalist-border brutalist-shadow p-8 bg-secondary">
              <Zap className="w-12 h-12 mb-4 text-foreground" />
              <h3 className="text-2xl font-bold mb-3">Autonomous Operation</h3>
              <p className="font-mono text-sm leading-relaxed">
                Iteratively completes tasks through analysis, planning, execution, and observation. 
                Self-corrects errors and tries alternative approaches.
              </p>
            </div>
            <div className="brutalist-border brutalist-shadow p-8 bg-background">
              <Database className="w-12 h-12 mb-4 text-primary" />
              <h3 className="text-2xl font-bold mb-3">Flexibility & Extensibility</h3>
              <p className="font-mono text-sm leading-relaxed">
                Multi-language support, custom software installation, external API access, 
                and Turing-complete environment for open-ended objectives.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="border-b-4 border-foreground bg-muted text-background">
        <div className="container py-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
            HOW IT WORKS
          </h2>
          <div className="max-w-4xl mx-auto space-y-6">
            {[
              { num: "01", title: "UNDERSTAND", desc: "Analyze your intent and requirements" },
              { num: "02", title: "PLAN", desc: "Create multi-phase approach with clear steps" },
              { num: "03", title: "EXECUTE", desc: "Use appropriate tools to complete tasks" },
              { num: "04", title: "ITERATE", desc: "Repeat until objective is fully achieved" },
              { num: "05", title: "DELIVER", desc: "Present results with all necessary files" }
            ].map((step, index) => (
              <div key={index} className="brutalist-border brutalist-shadow p-6 bg-background text-foreground flex items-center gap-6">
                <div className="text-5xl font-bold text-primary font-mono">{step.num}</div>
                <div>
                  <h3 className="text-2xl font-bold mb-1">{step.title}</h3>
                  <p className="font-mono text-sm">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="bg-card">
        <div className="container py-16 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            READY TO GET STARTED?
          </h2>
          <p className="font-mono text-lg mb-8 max-w-2xl mx-auto">
            Simply describe what you want to accomplish. Manus will understand, plan, execute, 
            and deliver results autonomously.
          </p>
          <Button 
            size="lg"
            className="brutalist-border brutalist-shadow-lg bg-primary text-primary-foreground hover:translate-x-2 hover:translate-y-2 hover:shadow-none transition-all font-mono uppercase tracking-wider text-lg px-8 py-6"
            onClick={() => window.open('https://help.manus.im', '_blank')}
          >
            Visit Support Center <ExternalLink className="ml-2" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t-4 border-foreground bg-muted text-background">
        <div className="container py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="font-mono text-sm">
              © 2025 MANUS. AUTONOMOUS AI AGENT.
            </p>
            <p className="font-mono text-sm">
              FOR SUPPORT: <a href="https://help.manus.im" className="underline hover:text-primary" target="_blank" rel="noopener noreferrer">HELP.MANUS.IM</a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
