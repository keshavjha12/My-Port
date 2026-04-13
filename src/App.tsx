import { motion } from "motion/react";
import { 
  BarChart3, 
  Database, 
  Cpu, 
  Mail, 
  Phone, 
  MapPin, 
  Linkedin, 
  Github, 
  ExternalLink, 
  Download,
  Award,
  BookOpen,
  Briefcase,
  ChevronRight,
  Sparkles
} from "lucide-react";
import { CV_DATA } from "./constants";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1
  }
};

export default function App() {
  return (
    <div className="min-h-screen bg-background font-sans selection:bg-primary/20">
      {/* Technical Background Grid */}
      <div className="fixed inset-0 technical-grid pointer-events-none opacity-40" />

      {/* Navigation */}
      <nav className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-primary-foreground font-bold">
              KJ
            </div>
            <span className="font-bold text-xl tracking-tight hidden sm:inline-block">Keshav Jha</span>
          </div>
          <div className="flex items-center gap-4">
            <a 
              href="#dashboards" 
              className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "hidden md:flex")}
            >
              Dashboards
            </a>
            <a 
              href="#experience" 
              className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "hidden md:flex")}
            >
              Experience
            </a>
            <a 
              href="#skills" 
              className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "hidden md:flex")}
            >
              Skills
            </a>
            <Button variant="outline" size="sm" className="gap-2">
              <Download className="w-4 h-4" />
              Resume
            </Button>
          </div>
        </div>
      </nav>

      <main className="container mx-auto px-4 py-12 relative">
        {/* Hero Section */}
        <section className="mb-24">
          <div className="grid lg:grid-template-columns-[1fr_400px] gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Badge variant="secondary" className="mb-4 px-3 py-1 text-sm font-medium">
                Available for new opportunities
              </Badge>
              <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6 leading-tight">
                {CV_DATA.name}
              </h1>
              <div className="flex flex-wrap gap-3 mb-8">
                {CV_DATA.titles.map((title, i) => (
                  <div key={i} className="flex items-center gap-2 text-muted-foreground font-medium">
                    {i > 0 && <Separator orientation="vertical" className="h-4" />}
                    <span>{title}</span>
                  </div>
                ))}
              </div>
              <p className="text-xl text-muted-foreground max-w-2xl mb-8 leading-relaxed">
                {CV_DATA.summary}
              </p>
              <div className="flex flex-wrap gap-4">
                <Button size="lg" className="gap-2">
                  <Mail className="w-4 h-4" />
                  Contact Me
                </Button>
                <div className="flex items-center gap-2">
                  <a 
                    href={CV_DATA.contact.linkedin} 
                    className={buttonVariants({ variant: "outline", size: "icon" })}
                    aria-label="LinkedIn"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                  <a 
                    href={CV_DATA.contact.github} 
                    className={buttonVariants({ variant: "outline", size: "icon" })}
                    aria-label="GitHub"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="hidden lg:block"
            >
              <Card className="border-2 border-primary/10 bg-card/50 backdrop-blur shadow-2xl overflow-hidden">
                <div className="p-8 space-y-6">
                  <div className="flex items-center gap-4">
                    <Avatar className="w-16 h-16 border-2 border-primary/20">
                      <AvatarImage src="https://picsum.photos/seed/keshav/200" />
                      <AvatarFallback>KJ</AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="font-bold text-lg">Contact Details</h3>
                      <p className="text-sm text-muted-foreground">{CV_DATA.contact.location}</p>
                    </div>
                  </div>
                  <Separator />
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 text-sm">
                      <div className="w-8 h-8 rounded bg-primary/10 flex items-center justify-center text-primary">
                        <Mail className="w-4 h-4" />
                      </div>
                      <span>{CV_DATA.contact.email}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <div className="w-8 h-8 rounded bg-primary/10 flex items-center justify-center text-primary">
                        <Phone className="w-4 h-4" />
                      </div>
                      <span>{CV_DATA.contact.phone}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <div className="w-8 h-8 rounded bg-primary/10 flex items-center justify-center text-primary">
                        <MapPin className="w-4 h-4" />
                      </div>
                      <span>{CV_DATA.contact.location}</span>
                    </div>
                  </div>
                </div>
                <div className="bg-primary/5 p-4 text-center text-xs font-mono text-primary/60 uppercase tracking-widest">
                  BI & Data Specialist
                </div>
              </Card>
            </motion.div>
          </div>
        </section>

        {/* Stats Grid */}
        <section className="mb-24">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {CV_DATA.achievements.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="h-full border-none bg-secondary/50 hover:bg-secondary transition-colors">
                  <CardContent className="p-6 flex flex-col items-center text-center justify-center h-full">
                    <Award className="w-5 h-5 mb-2 text-primary opacity-60" />
                    <span className="text-lg font-bold tracking-tight">{stat}</span>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Featured Dashboards Section */}
        <section id="dashboards" className="mb-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <h2 className="text-3xl font-bold tracking-tight mb-2">Featured BI Dashboards</h2>
              <p className="text-muted-foreground">Visualizing complex data into actionable business insights</p>
            </div>
            <Button variant="outline" className="gap-2">
              <BarChart3 className="w-4 h-4" />
              View All Reports
            </Button>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {CV_DATA.projects.map((project, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="group overflow-hidden border-2 border-transparent hover:border-primary/20 transition-all duration-300 bg-card/50 backdrop-blur">
                  <div className="aspect-video overflow-hidden relative">
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                      <Button variant="secondary" size="sm" className="gap-2">
                        <ExternalLink className="w-4 h-4" />
                        View Live Dashboard
                      </Button>
                    </div>
                  </div>
                  <CardHeader>
                    <CardTitle className="text-xl group-hover:text-primary transition-colors">{project.title}</CardTitle>
                    <CardDescription className="line-clamp-2">{project.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag, j) => (
                        <Badge key={j} variant="outline" className="text-[10px] uppercase tracking-wider font-mono">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Experience & Skills Tabs */}
        <section id="experience" className="mb-24">
          <Tabs defaultValue="experience" className="w-full">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
              <div>
                <h2 className="text-3xl font-bold tracking-tight mb-2">Professional Journey</h2>
                <p className="text-muted-foreground">My career path and technical expertise</p>
              </div>
              <TabsList className="grid w-full md:w-auto grid-cols-2">
                <TabsTrigger value="experience" className="gap-2">
                  <Briefcase className="w-4 h-4" />
                  Experience
                </TabsTrigger>
                <TabsTrigger value="skills" className="gap-2">
                  <Cpu className="w-4 h-4" />
                  Skills
                </TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="experience" className="space-y-8">
              {CV_DATA.experience.map((exp, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Card className="overflow-hidden border-l-4 border-l-primary">
                    <CardHeader className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                      <div>
                        <CardTitle className="text-xl">{exp.role}</CardTitle>
                        <CardDescription className="text-base font-medium text-primary mt-1">
                          {exp.company} • {exp.location}
                        </CardDescription>
                      </div>
                      <Badge variant="outline" className="w-fit font-mono">
                        {exp.period}
                      </Badge>
                    </CardHeader>
                    {exp.highlights.length > 0 && (
                      <CardContent>
                        <ul className="space-y-3">
                          {exp.highlights.map((highlight, j) => (
                            <li key={j} className="flex gap-3 text-muted-foreground">
                              <ChevronRight className="w-4 h-4 mt-1 text-primary shrink-0" />
                              <span>{highlight}</span>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    )}
                  </Card>
                </motion.div>
              ))}
            </TabsContent>

            <TabsContent value="skills">
              <div id="skills" className="grid md:grid-cols-3 gap-8">
                {/* Power BI Skills */}
                <Card className="bg-card/50">
                  <CardHeader>
                    <div className="w-10 h-10 rounded-lg bg-yellow-500/10 flex items-center justify-center text-yellow-600 mb-2">
                      <BarChart3 className="w-6 h-6" />
                    </div>
                    <CardTitle>Power BI & BI</CardTitle>
                    <CardDescription>Core reporting & visualization stack</CardDescription>
                  </CardHeader>
                  <CardContent className="flex flex-wrap gap-2">
                    {CV_DATA.skills.powerBI.map((skill, i) => (
                      <Badge key={i} variant="secondary" className="bg-yellow-500/5 text-yellow-700 border-yellow-500/20">
                        {skill}
                      </Badge>
                    ))}
                  </CardContent>
                </Card>

                {/* Data & Cloud Skills */}
                <Card className="bg-card/50">
                  <CardHeader>
                    <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-600 mb-2">
                      <Database className="w-6 h-6" />
                    </div>
                    <CardTitle>Data & Cloud</CardTitle>
                    <CardDescription>Backend, ETL & cloud infrastructure</CardDescription>
                  </CardHeader>
                  <CardContent className="flex flex-wrap gap-2">
                    {CV_DATA.skills.dataCloud.map((skill, i) => (
                      <Badge key={i} variant="secondary" className="bg-blue-500/5 text-blue-700 border-blue-500/20">
                        {skill}
                      </Badge>
                    ))}
                  </CardContent>
                </Card>

                {/* Gen AI Skills */}
                <Card className="bg-card/50">
                  <CardHeader>
                    <div className="w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center text-purple-600 mb-2">
                      <Sparkles className="w-6 h-6" />
                    </div>
                    <CardTitle>Gen AI & LLM</CardTitle>
                    <CardDescription>Modern AI integration & automation</CardDescription>
                  </CardHeader>
                  <CardContent className="flex flex-wrap gap-2">
                    {CV_DATA.skills.genAI.map((skill, i) => (
                      <Badge key={i} variant="secondary" className="bg-purple-500/5 text-purple-700 border-purple-500/20">
                        {skill}
                      </Badge>
                    ))}
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </section>

        {/* Education & Achievements */}
        <section className="grid md:grid-cols-2 gap-12 mb-24">
          <div>
            <div className="flex items-center gap-3 mb-8">
              <BookOpen className="w-6 h-6 text-primary" />
              <h2 className="text-3xl font-bold tracking-tight">Education</h2>
            </div>
            <div className="space-y-6">
              {CV_DATA.education.map((edu, i) => (
                <div key={i} className="relative pl-8 border-l-2 border-muted pb-6 last:pb-0">
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-primary border-4 border-background" />
                  <h3 className="text-xl font-bold">{edu.degree}</h3>
                  <p className="text-primary font-medium">{edu.institution}</p>
                  <p className="text-sm text-muted-foreground mt-1">{edu.period}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center gap-3 mb-8">
              <Award className="w-6 h-6 text-primary" />
              <h2 className="text-3xl font-bold tracking-tight">Key Achievements</h2>
            </div>
            <div className="grid gap-4">
              {CV_DATA.achievements.map((achievement, i) => (
                <Card key={i} className="bg-secondary/30 border-none">
                  <CardContent className="p-4 flex items-center gap-4">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                    <span className="font-medium">{achievement}</span>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Footer CTA */}
        <section className="text-center py-24 border-t">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold tracking-tighter mb-6">Let's build something insightful together.</h2>
            <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
              I'm always open to discussing new projects, data challenges, or opportunities in the BI and Analytics space.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg" className="px-8">Get In Touch</Button>
              <Button size="lg" variant="outline" className="px-8">View Projects</Button>
            </div>
          </motion.div>
        </section>
      </main>

      <footer className="border-t py-12 bg-secondary/20">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-primary rounded flex items-center justify-center text-primary-foreground font-bold text-xs">
              KJ
            </div>
            <span className="font-bold tracking-tight">Keshav Jha</span>
          </div>
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Keshav Jha. Built with React & Tailwind.
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><Linkedin className="w-5 h-5" /></a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><Github className="w-5 h-5" /></a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><Mail className="w-5 h-5" /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}
