import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Home, Building2, GraduationCap, CheckCircle } from "lucide-react";

interface ActionItem {
  id: string;
  title: string;
  description: string;
  impact: string;
  timeframe: "today" | "week" | "month";
}

interface ActionChecklistProps {
  title?: string;
  description?: string;
}

const actionsByContext = {
  home: [
    {
      id: "switch-led",
      title: "Switch to LED bulbs",
      description: "Replace your most-used light bulbs with LEDs",
      impact: "Save 75% on lighting energy",
      timeframe: "today" as const
    },
    {
      id: "unplug-devices",
      title: "Unplug unused devices",
      description: "Disconnect chargers and appliances when not in use",
      impact: "Reduce phantom energy by 10%",
      timeframe: "today" as const
    },
    {
      id: "shorter-showers",
      title: "Take 5-minute showers",
      description: "Set a timer and aim for shorter shower times",
      impact: "Save 12,500 gallons/year",
      timeframe: "week" as const
    },
    {
      id: "meal-planning",
      title: "Plan weekly meals",
      description: "Reduce food waste by planning and buying only what you need",
      impact: "Cut food waste by 40%",
      timeframe: "week" as const
    },
    {
      id: "composting",
      title: "Start composting",
      description: "Set up a simple compost bin for food scraps",
      impact: "Divert 30% of household waste",
      timeframe: "month" as const
    },
    {
      id: "insulation",
      title: "Improve home insulation",
      description: "Add weatherstripping or caulk around windows and doors",
      impact: "Save 15% on heating/cooling",
      timeframe: "month" as const
    }
  ],
  work: [
    {
      id: "digital-receipts",
      title: "Go paperless",
      description: "Switch to digital receipts and documents",
      impact: "Save 17 trees per person/year",
      timeframe: "today" as const
    },
    {
      id: "reusable-cups",
      title: "Bring reusable cup",
      description: "Use your own mug for coffee and tea",
      impact: "Avoid 500 cups/year",
      timeframe: "today" as const
    },
    {
      id: "bike-commute",
      title: "Bike or walk once/week",
      description: "Choose active transportation for short trips",
      impact: "Save 2,400 lbs CO2/year",
      timeframe: "week" as const
    },
    {
      id: "lunch-prep",
      title: "Pack lunch 3x/week",
      description: "Reduce takeout packaging and food miles",
      impact: "Cut 156 containers/year",
      timeframe: "week" as const
    },
    {
      id: "green-team",
      title: "Start office green team",
      description: "Organize colleagues around sustainability initiatives",
      impact: "Multiply your impact 10x",
      timeframe: "month" as const
    },
    {
      id: "remote-meetings",
      title: "Suggest remote meetings",
      description: "Reduce travel for meetings that can be done virtually",
      impact: "Save 2.6 tons CO2/year",
      timeframe: "month" as const
    }
  ],
  school: [
    {
      id: "water-bottle",
      title: "Bring reusable water bottle",
      description: "Stop buying single-use plastic bottles",
      impact: "Avoid 365 bottles/year",
      timeframe: "today" as const
    },
    {
      id: "both-sides-paper",
      title: "Print on both sides",
      description: "Use double-sided printing and reuse paper",
      impact: "Cut paper use by 50%",
      timeframe: "today" as const
    },
    {
      id: "eco-club",
      title: "Join environmental club",
      description: "Connect with like-minded students for bigger projects",
      impact: "Amplify collective action",
      timeframe: "week" as const
    },
    {
      id: "share-textbooks",
      title: "Share or buy used books",
      description: "Coordinate with classmates to share resources",
      impact: "Save $400 and resources",
      timeframe: "week" as const
    },
    {
      id: "campus-garden",
      title: "Propose campus garden",
      description: "Work with administration to start sustainable food growing",
      impact: "Create lasting change",
      timeframe: "month" as const
    },
    {
      id: "waste-audit",
      title: "Organize waste audit",
      description: "Measure and improve school recycling programs",
      impact: "Reduce school waste by 25%",
      timeframe: "month" as const
    }
  ]
};

const contextIcons = {
  home: <Home className="w-5 h-5" />,
  work: <Building2 className="w-5 h-5" />,
  school: <GraduationCap className="w-5 h-5" />
};

const timeframeBadges = {
  today: { label: "Today", className: "bg-success/20 text-success hover:bg-success/30" },
  week: { label: "This week", className: "bg-warning/20 text-warning hover:bg-warning/30" },
  month: { label: "This month", className: "bg-secondary/20 text-secondary hover:bg-secondary/30" }
};

export const ActionChecklist = ({ title = "Take Action", description }: ActionChecklistProps) => {
  const [selectedContext, setSelectedContext] = useState<'home' | 'work' | 'school'>('home');
  const [completedActions, setCompletedActions] = useState<Set<string>>(new Set());
  const [filter, setFilter] = useState<'all' | 'today' | 'week' | 'month'>('all');

  const currentActions = actionsByContext[selectedContext];
  const filteredActions = filter === 'all' 
    ? currentActions 
    : currentActions.filter(action => action.timeframe === filter);

  const completedCount = currentActions.filter(action => 
    completedActions.has(action.id)
  ).length;

  const handleToggleAction = (actionId: string) => {
    const newCompleted = new Set(completedActions);
    if (newCompleted.has(actionId)) {
      newCompleted.delete(actionId);
    } else {
      newCompleted.add(actionId);
    }
    setCompletedActions(newCompleted);
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span className="text-2xl font-bold text-card-foreground">{title}</span>
          <div className="flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-success" />
            <span className="text-sm text-muted-foreground">
              {completedCount}/{currentActions.length}
            </span>
          </div>
        </CardTitle>
        {description && (
          <p className="text-muted-foreground">{description}</p>
        )}
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Context Selector */}
        <div>
          <h4 className="text-sm font-semibold text-card-foreground mb-3">Choose your situation:</h4>
          <div className="flex gap-2">
            {(Object.keys(contextIcons) as Array<keyof typeof contextIcons>).map((context) => (
              <Button
                key={context}
                variant={selectedContext === context ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedContext(context)}
                className="flex items-center gap-2 capitalize"
              >
                {contextIcons[context]}
                {context}
              </Button>
            ))}
          </div>
        </div>

        {/* Timeframe Filter */}
        <div>
          <h4 className="text-sm font-semibold text-card-foreground mb-3">Filter by timeframe:</h4>
          <div className="flex gap-2 flex-wrap">
            <Button
              variant={filter === 'all' ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter('all')}
            >
              All actions
            </Button>
            {(Object.keys(timeframeBadges) as Array<keyof typeof timeframeBadges>).map((timeframe) => (
              <Button
                key={timeframe}
                variant={filter === timeframe ? "default" : "outline"}
                size="sm"
                onClick={() => setFilter(timeframe)}
              >
                {timeframeBadges[timeframe].label}
              </Button>
            ))}
          </div>
        </div>

        {/* Progress Bar */}
        {completedCount > 0 && (
          <div className="p-4 bg-primary/5 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-card-foreground">
                Progress for {selectedContext}
              </span>
              <span className="text-sm text-muted-foreground">
                {Math.round((completedCount / currentActions.length) * 100)}%
              </span>
            </div>
            <div className="w-full bg-muted rounded-full h-2">
              <div 
                className="bg-primary rounded-full h-2 transition-all duration-300"
                style={{ width: `${(completedCount / currentActions.length) * 100}%` }}
              />
            </div>
          </div>
        )}

        {/* Action Items */}
        <div className="space-y-3">
          {filteredActions.map((action) => (
            <div
              key={action.id}
              className={`p-4 rounded-lg border transition-all duration-200 ${
                completedActions.has(action.id)
                  ? 'bg-success/5 border-success/20'
                  : 'bg-card border-border/50 hover:border-primary/30'
              }`}
            >
              <div className="flex items-start gap-4">
                <Checkbox
                  checked={completedActions.has(action.id)}
                  onCheckedChange={() => handleToggleAction(action.id)}
                  className="mt-1"
                />
                <div className="flex-1 space-y-2">
                  <div className="flex items-start justify-between gap-4">
                    <h5 className={`font-semibold ${
                      completedActions.has(action.id) 
                        ? 'text-success line-through' 
                        : 'text-card-foreground'
                    }`}>
                      {action.title}
                    </h5>
                    <Badge 
                      variant="secondary" 
                      className={timeframeBadges[action.timeframe].className}
                    >
                      {timeframeBadges[action.timeframe].label}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {action.description}
                  </p>
                  <p className="text-sm font-medium text-primary">
                    💚 {action.impact}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredActions.length === 0 && (
          <div className="text-center py-8 text-muted-foreground">
            <p>No actions found for this timeframe.</p>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => setFilter('all')}
              className="mt-2"
            >
              Show all actions
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
};