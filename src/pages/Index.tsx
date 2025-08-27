import { useState } from "react";
import { HeroSection } from "@/components/ui/hero-section";
import { IssueCard } from "@/components/ui/issue-card";
import { ActionChecklist } from "@/components/ui/action-checklist";
import { QuizComponent } from "@/components/ui/quiz-component";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Thermometer, 
  Trees, 
  Droplets, 
  Wind, 
  Recycle, 
  Mail,
  ArrowRight,
  CheckCircle,
  Globe
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Index = () => {
  const [activeTab, setActiveTab] = useState("home");
  const [email, setEmail] = useState("");
  const { toast } = useToast();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      toast({
        title: "Thank you for subscribing!",
        description: "You'll receive weekly environmental tips and updates.",
      });
      setEmail("");
    }
  };

  const scrollToAction = () => {
    setActiveTab("action");
    setTimeout(() => {
      document.getElementById("action-section")?.scrollIntoView({ 
        behavior: "smooth" 
      });
    }, 100);
  };

  const issuesData = [
    {
      title: "Climate Change",
      summary: "Rising global temperatures are changing weather patterns, melting ice caps, and affecting ecosystems worldwide. Small daily choices can help slow this process.",
      readTime: "2 min read",
      icon: <Thermometer className="w-6 h-6" />,
      impacts: [
        "Global temperatures have risen 1.1°C since pre-industrial times",
        "Sea levels are rising 3.3mm per year, threatening coastal cities",
        "Extreme weather events are 5x more frequent than in the 1960s"
      ],
      myths: [
        {
          myth: "Climate change is natural, not caused by humans",
          fact: "97% of climate scientists agree that current warming is primarily caused by human activities, particularly burning fossil fuels.",
          source: "NASA Climate Change Evidence"
        },
        {
          myth: "CO2 is plant food, so more is better",
          fact: "While plants use CO2, higher concentrations increase temperatures and change precipitation patterns, often harming plant growth overall.",
          source: "IPCC Climate Assessment Reports"
        }
      ],
      quickActions: [
        "Switch to renewable energy or green energy plans",
        "Reduce car trips by walking, biking, or using public transport",
        "Eat more plant-based meals (livestock produces 14.5% of global emissions)"
      ]
    },
    {
      title: "Biodiversity Loss",
      summary: "Species are disappearing 1,000x faster than natural rates. Protecting habitats and reducing pollution helps preserve the web of life that supports us all.",
      readTime: "3 min read", 
      icon: <Trees className="w-6 h-6" />,
      impacts: [
        "We're in the 6th mass extinction - 1 million species face extinction",
        "Wildlife populations have declined 68% since 1970",
        "Pollinator decline threatens 75% of food crops"
      ],
      myths: [
        {
          myth: "Extinction is natural - species come and go",
          fact: "Current extinction rates are 100-1,000x higher than natural background rates, primarily due to habitat destruction and pollution.",
          source: "UN Biodiversity Report 2020"
        },
        {
          myth: "Technology can replace what nature provides",
          fact: "Ecosystem services (clean air, water, pollination) are worth $125 trillion annually - impossible to replicate artificially.",
          source: "Nature Journal Economic Valuation"
        }
      ],
      quickActions: [
        "Plant native flowers and trees to support local wildlife",
        "Reduce pesticide use - choose organic when possible",
        "Support sustainable seafood to protect ocean ecosystems"
      ]
    },
    {
      title: "Water Scarcity",
      summary: "2 billion people lack access to safe drinking water. Simple conservation steps help protect this precious resource for everyone.",
      readTime: "2 min read",
      icon: <Droplets className="w-6 h-6" />,
      impacts: [
        "2 billion people lack safely managed drinking water at home",
        "Agriculture uses 70% of global freshwater supply",
        "Water demand is increasing 1% per year globally"
      ],
      myths: [
        {
          myth: "The Earth has plenty of water",
          fact: "Only 0.3% of Earth's water is accessible freshwater. Most is locked in ice caps or underground aquifers.",
          source: "UN World Water Development Report"
        },
        {
          myth: "Desalination will solve water shortages",
          fact: "Desalination is energy-intensive and expensive, producing toxic brine waste that harms marine ecosystems.",
          source: "Environmental Research Letters"
        }
      ],
      quickActions: [
        "Take shorter showers (save up to 25 gallons per shower)",
        "Fix leaks promptly - a dripping faucet wastes 3,000 gallons/year",
        "Collect rainwater for garden watering"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <HeroSection onGetStarted={scrollToAction} />
      
      <main className="container mx-auto px-6 py-16 space-y-20">
        {/* Navigation Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-8 bg-card/50 backdrop-blur-sm sticky top-4 z-10">
            <TabsTrigger value="home" className="flex items-center gap-2">
              <Globe className="w-4 h-4" />
              Issues
            </TabsTrigger>
            <TabsTrigger value="action" className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4" />
              Take Action
            </TabsTrigger>
            <TabsTrigger value="quiz" className="flex items-center gap-2">
              <Wind className="w-4 h-4" />
              Quiz
            </TabsTrigger>
            <TabsTrigger value="subscribe" className="flex items-center gap-2">
              <Mail className="w-4 h-4" />
              Subscribe
            </TabsTrigger>
          </TabsList>

          <TabsContent value="home" className="space-y-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-foreground mb-4">
                Understanding Our Environmental Challenges
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Learn about the most pressing environmental issues in plain language, 
                with science-backed facts and actionable solutions.
              </p>
            </div>
            
            <div className="grid gap-8 md:grid-cols-1 lg:grid-cols-1 max-w-4xl mx-auto">
              {issuesData.map((issue, index) => (
                <IssueCard key={index} {...issue} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="action" className="space-y-8" id="action-section">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-foreground mb-4">
                Your Personal Action Plan
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Choose actions that fit your lifestyle. Every small step creates positive change.
              </p>
            </div>
            
            <div className="max-w-4xl mx-auto">
              <ActionChecklist 
                description="Simple, effective actions you can take today, this week, and this month to help the environment."
              />
            </div>
          </TabsContent>

          <TabsContent value="quiz" className="space-y-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-foreground mb-4">
                How Green Is Your Day?
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Take our quick 5-question quiz to get personalized tips for living more sustainably.
              </p>
            </div>
            
            <div className="flex justify-center">
              <QuizComponent />
            </div>
          </TabsContent>

          <TabsContent value="subscribe" className="space-y-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-foreground mb-4">
                Stay Informed & Inspired
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Get weekly tips, latest environmental news, and practical actions delivered to your inbox.
              </p>
            </div>

            <Card className="max-w-2xl mx-auto">
              <CardHeader>
                <CardTitle className="text-2xl text-center text-card-foreground">
                  Join Our Environmental Community
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-success flex-shrink-0" />
                    <span>Weekly environmental tips you can actually use</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-success flex-shrink-0" />
                    <span>Latest research explained in plain language</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-success flex-shrink-0" />
                    <span>New action challenges and progress tracking</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-success flex-shrink-0" />
                    <span>No spam, unsubscribe anytime</span>
                  </div>
                </div>

                <form onSubmit={handleSubscribe} className="flex gap-3">
                  <Input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="flex-1"
                    required
                  />
                  <Button type="submit" className="px-8">
                    Subscribe
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>

      {/* Footer */}
      <footer className="bg-card/30 backdrop-blur-sm border-t border-border/50 py-12 mt-20">
        <div className="container mx-auto px-6 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Globe className="w-6 h-6 text-primary" />
            <span className="text-xl font-bold text-foreground">EarthSpark Guide</span>
          </div>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Empowering individuals to make informed environmental choices through clear information and actionable solutions.
          </p>
          <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground">
            <span>Science-backed information</span>
            <span>•</span>
            <span>Plain language explanations</span>
            <span>•</span>
            <span>Practical actions</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
