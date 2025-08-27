import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ChevronDown, ChevronRight, AlertTriangle, CheckCircle, Clock } from "lucide-react";

interface Myth {
  myth: string;
  fact: string;
  source: string;
}

interface IssueCardProps {
  title: string;
  summary: string;
  readTime: string;
  icon: React.ReactNode;
  impacts: string[];
  myths: Myth[];
  quickActions: string[];
  onLearnMore?: () => void;
}

export const IssueCard = ({ 
  title, 
  summary, 
  readTime, 
  icon, 
  impacts, 
  myths, 
  quickActions,
  onLearnMore 
}: IssueCardProps) => {
  const [showDetails, setShowDetails] = useState(false);
  const [showMythFacts, setShowMythFacts] = useState<number | null>(null);

  return (
    <Card className="group hover:shadow-medium transition-all duration-300 hover:-translate-y-1 bg-card border-border/50">
      <CardHeader className="pb-4">
        <div className="flex items-start gap-4">
          <div className="p-3 rounded-lg bg-primary/10 text-primary group-hover:scale-110 transition-transform duration-300">
            {icon}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <Badge variant="secondary" className="text-xs font-medium">
                <Clock className="w-3 h-3 mr-1" />
                {readTime}
              </Badge>
            </div>
            <CardTitle className="text-xl font-bold text-card-foreground group-hover:text-primary transition-colors">
              {title}
            </CardTitle>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <p className="text-muted-foreground leading-relaxed">{summary}</p>
        
        <div className="flex gap-2">
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => setShowDetails(!showDetails)}
            className="group/btn"
          >
            {showDetails ? (
              <>
                <ChevronDown className="w-4 h-4 mr-2 transition-transform" />
                Hide details
              </>
            ) : (
              <>
                <ChevronRight className="w-4 h-4 mr-2 group-hover/btn:translate-x-1 transition-transform" />
                Show details
              </>
            )}
          </Button>
          
          {onLearnMore && (
            <Button size="sm" onClick={onLearnMore}>
              Learn more
            </Button>
          )}
        </div>
        
        {showDetails && (
          <div className="space-y-6 pt-4 border-t border-border/50 animate-in slide-in-from-top-2 duration-300">
            {/* Real-world impacts */}
            <div>
              <h4 className="font-semibold text-card-foreground mb-3 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-warning" />
                Real-world impacts
              </h4>
              <ul className="space-y-2">
                {impacts.map((impact, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <div className="w-1.5 h-1.5 rounded-full bg-warning mt-2 flex-shrink-0"></div>
                    {impact}
                  </li>
                ))}
              </ul>
            </div>
            
            {/* Myth vs Fact */}
            <div>
              <h4 className="font-semibold text-card-foreground mb-3">Myth vs Fact</h4>
              <div className="space-y-3">
                {myths.map((mythFact, index) => (
                  <div key={index} className="border border-border/50 rounded-lg overflow-hidden">
                    <button
                      onClick={() => setShowMythFacts(showMythFacts === index ? null : index)}
                      className="w-full p-4 text-left bg-muted/30 hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-muted-foreground">
                          💭 Sounds right? "{mythFact.myth}"
                        </span>
                        <ChevronDown className={`w-4 h-4 transition-transform ${
                          showMythFacts === index ? 'rotate-180' : ''
                        }`} />
                      </div>
                    </button>
                    
                    {showMythFacts === index && (
                      <div className="p-4 bg-success/5 border-t border-success/20">
                        <div className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-success mt-0.5 flex-shrink-0" />
                          <div>
                            <p className="text-sm text-card-foreground mb-2">
                              <strong>Here's what data shows:</strong> {mythFact.fact}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              Source: {mythFact.source}
                            </p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
            
            {/* Quick Actions */}
            <div>
              <h4 className="font-semibold text-card-foreground mb-3">What you can do</h4>
              <div className="grid gap-2">
                {quickActions.map((action, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 bg-primary/5 rounded-lg">
                    <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-xs font-bold text-primary">
                      {index + 1}
                    </div>
                    <span className="text-sm text-card-foreground">{action}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};