import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Share2, RotateCcw, Leaf, Trophy, Target } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface QuizQuestion {
  id: string;
  question: string;
  options: Array<{
    id: string;
    text: string;
    points: number;
  }>;
}

interface QuizResult {
  score: number;
  level: "Getting Started" | "Eco-Aware" | "Green Champion";
  description: string;
  tips: string[];
  color: "text-warning" | "text-secondary" | "text-success";
  icon: React.ReactNode;
}

const questions: QuizQuestion[] = [
  {
    id: "transport",
    question: "How do you usually get to work or school?",
    options: [
      { id: "car-alone", text: "Drive alone in a car", points: 1 },
      { id: "carpool", text: "Carpool or use rideshare", points: 2 },
      { id: "public", text: "Public transport", points: 3 },
      { id: "active", text: "Walk, bike, or work from home", points: 4 }
    ]
  },
  {
    id: "energy",
    question: "Which best describes your home energy use?",
    options: [
      { id: "no-awareness", text: "I don't think about it much", points: 1 },
      { id: "some-effort", text: "I turn off lights sometimes", points: 2 },
      { id: "conscious", text: "I actively try to save energy", points: 3 },
      { id: "optimized", text: "I have LED bulbs and smart thermostats", points: 4 }
    ]
  },
  {
    id: "waste",
    question: "How do you handle household waste?",
    options: [
      { id: "minimal", text: "Everything goes in one bin", points: 1 },
      { id: "basic", text: "I recycle paper and plastic", points: 2 },
      { id: "good", text: "I recycle and reduce packaging", points: 3 },
      { id: "excellent", text: "I recycle, compost, and buy minimal packaging", points: 4 }
    ]
  },
  {
    id: "food",
    question: "How often do you eat plant-based meals?",
    options: [
      { id: "never", text: "Rarely or never", points: 1 },
      { id: "sometimes", text: "A few times a month", points: 2 },
      { id: "often", text: "A few times a week", points: 3 },
      { id: "mostly", text: "Most meals are plant-based", points: 4 }
    ]
  },
  {
    id: "consumption",
    question: "When you need something new, what do you do first?",
    options: [
      { id: "buy-new", text: "Buy new online or in stores", points: 1 },
      { id: "compare", text: "Compare prices at different stores", points: 2 },
      { id: "secondhand", text: "Check secondhand options first", points: 3 },
      { id: "avoid", text: "Ask myself if I really need it", points: 4 }
    ]
  }
];

const getResult = (score: number): QuizResult => {
  if (score <= 8) {
    return {
      score,
      level: "Getting Started",
      description: "You're beginning your environmental journey! Small changes can make a big difference.",
      tips: [
        "Start with one change: switch to LED bulbs or bring a reusable water bottle",
        "Try 'Meatless Monday' - replace one meat meal per week with plants",
        "Unplug devices when not in use to save energy and money"
      ],
      color: "text-warning",
      icon: <Target className="w-6 h-6" />
    };
  } else if (score <= 15) {
    return {
      score,
      level: "Eco-Aware",
      description: "Great progress! You're making conscious choices that help the environment.",
      tips: [
        "Level up by composting food scraps - it's easier than you think!",
        "Try walking or biking for trips under 2 miles",
        "Buy in bulk to reduce packaging waste"
      ],
      color: "text-secondary",
      icon: <Leaf className="w-6 h-6" />
    };
  } else {
    return {
      score,
      level: "Green Champion",
      description: "Excellent! You're living sustainably and inspiring others.",
      tips: [
        "Share your knowledge - teach friends and family your eco-habits",
        "Consider advocacy: support environmental policies in your community",
        "Track your carbon footprint to find new areas for improvement"
      ],
      color: "text-success",
      icon: <Trophy className="w-6 h-6" />
    };
  }
};

export const QuizComponent = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [showResult, setShowResult] = useState(false);
  const { toast } = useToast();

  const handleAnswer = (questionId: string, optionId: string) => {
    setAnswers(prev => ({ ...prev, [questionId]: optionId }));
    
    if (currentQuestion < questions.length - 1) {
      setTimeout(() => {
        setCurrentQuestion(prev => prev + 1);
      }, 300);
    } else {
      setTimeout(() => {
        setShowResult(true);
      }, 300);
    }
  };

  const calculateScore = () => {
    return questions.reduce((total, question) => {
      const selectedOption = question.options.find(
        option => option.id === answers[question.id]
      );
      return total + (selectedOption?.points || 0);
    }, 0);
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setShowResult(false);
  };

  const shareResult = (result: QuizResult) => {
    if (navigator.share) {
      navigator.share({
        title: "My Environmental Quiz Result",
        text: `I'm a ${result.level}! Take this quick quiz to see how green your day is.`,
        url: window.location.href
      });
    } else {
      navigator.clipboard.writeText(
        `I'm a ${result.level}! Take this quiz to see how green your day is: ${window.location.href}`
      );
      toast({
        title: "Link copied!",
        description: "Share link copied to clipboard"
      });
    }
  };

  const progress = ((currentQuestion + (showResult ? 1 : 0)) / questions.length) * 100;
  const result = showResult ? getResult(calculateScore()) : null;

  if (showResult && result) {
    return (
      <Card className="w-full max-w-2xl mx-auto">
        <CardHeader className="text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className={`p-3 rounded-full bg-primary/10 ${result.color}`}>
              {result.icon}
            </div>
          </div>
          <CardTitle className="text-3xl font-bold text-card-foreground">
            You're a {result.level}!
          </CardTitle>
          <div className="flex items-center justify-center gap-4 mt-4">
            <Badge variant="outline" className="text-lg px-4 py-2">
              {result.score}/20 points
            </Badge>
          </div>
        </CardHeader>

        <CardContent className="space-y-6">
          <p className="text-center text-lg text-muted-foreground">
            {result.description}
          </p>

          <div>
            <h4 className="font-semibold text-card-foreground mb-4 text-center">
              Your personalized action tips:
            </h4>
            <div className="space-y-3">
              {result.tips.map((tip, index) => (
                <div key={index} className="flex gap-3 p-4 bg-primary/5 rounded-lg">
                  <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-sm font-bold text-primary flex-shrink-0">
                    {index + 1}
                  </div>
                  <p className="text-sm text-card-foreground">{tip}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <Button onClick={resetQuiz} variant="outline" className="flex-1">
              <RotateCcw className="w-4 h-4 mr-2" />
              Take again
            </Button>
            <Button onClick={() => shareResult(result)} className="flex-1">
              <Share2 className="w-4 h-4 mr-2" />
              Share result
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  const question = questions[currentQuestion];

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <Badge variant="outline">
              Question {currentQuestion + 1} of {questions.length}
            </Badge>
            <div className="text-sm text-muted-foreground">
              How green is your day?
            </div>
          </div>
          
          <Progress value={progress} className="w-full" />
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        <div>
          <CardTitle className="text-xl font-semibold text-card-foreground mb-6 leading-relaxed">
            {question.question}
          </CardTitle>
          
          <div className="space-y-3">
            {question.options.map((option) => (
              <Button
                key={option.id}
                variant="outline"
                className="w-full justify-start text-left p-4 h-auto hover:bg-primary/5 hover:border-primary/30 transition-all duration-200"
                onClick={() => handleAnswer(question.id, option.id)}
              >
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 rounded-full border-2 border-muted-foreground/30"></div>
                  <span className="text-sm">{option.text}</span>
                </div>
              </Button>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};