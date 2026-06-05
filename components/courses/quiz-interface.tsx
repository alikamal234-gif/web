"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  XCircle,
  Clock,
  Trophy,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Home,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

// Mock quiz data
const getQuizData = (quizId: string) => ({
  id: parseInt(quizId),
  title: "Quiz: Les bases des hooks",
  description: "Testez vos connaissances sur les hooks React",
  timeLimit: 600, // 10 minutes in seconds
  passingScore: 70,
  questions: [
    {
      id: 1,
      question: "Quel hook permet de gerer l'etat local d'un composant?",
      options: ["useEffect", "useState", "useContext", "useReducer"],
      correctAnswer: 1,
    },
    {
      id: 2,
      question: "Quand est-ce que useEffect est execute par defaut?",
      options: [
        "Uniquement au montage du composant",
        "Apres chaque rendu",
        "Uniquement au demontage",
        "Jamais automatiquement",
      ],
      correctAnswer: 1,
    },
    {
      id: 3,
      question: "Quel est le role du tableau de dependances dans useEffect?",
      options: [
        "Definir les variables a surveiller pour re-executer l'effet",
        "Stocker les resultats de l'effet",
        "Definir le type de l'effet",
        "Aucun role particulier",
      ],
      correctAnswer: 0,
    },
    {
      id: 4,
      question: "Comment eviter les re-rendus inutiles avec les hooks?",
      options: [
        "Utiliser uniquement useState",
        "Utiliser useMemo et useCallback",
        "Ne jamais utiliser useEffect",
        "Eviter les fonctions fleches",
      ],
      correctAnswer: 1,
    },
    {
      id: 5,
      question: "Quel hook permet de partager des donnees entre composants sans props drilling?",
      options: ["useState", "useEffect", "useContext", "useRef"],
      correctAnswer: 2,
    },
    {
      id: 6,
      question: "Quelle est la difference principale entre useState et useReducer?",
      options: [
        "useState est plus rapide",
        "useReducer permet une logique d'etat plus complexe",
        "useState ne fonctionne qu'avec les nombres",
        "Il n'y a pas de difference",
      ],
      correctAnswer: 1,
    },
    {
      id: 7,
      question: "Quel hook permet de stocker une valeur qui persiste entre les rendus sans causer de re-rendu?",
      options: ["useState", "useMemo", "useRef", "useCallback"],
      correctAnswer: 2,
    },
    {
      id: 8,
      question: "Les hooks peuvent-ils etre appeles conditionnellement?",
      options: [
        "Oui, sans restriction",
        "Non, ils doivent toujours etre appeles dans le meme ordre",
        "Oui, mais seulement useState",
        "Non, les hooks n'existent pas",
      ],
      correctAnswer: 1,
    },
    {
      id: 9,
      question: "Quel hook est utilise pour la gestion des formulaires complexes?",
      options: [
        "useState uniquement",
        "useReducer",
        "useForm (hook personnalise)",
        "Les deux dernieres reponses",
      ],
      correctAnswer: 3,
    },
    {
      id: 10,
      question: "Comment creer un hook personnalise?",
      options: [
        "En utilisant la syntaxe class",
        "En creant une fonction qui commence par 'use'",
        "En important depuis react-hooks",
        "C'est impossible",
      ],
      correctAnswer: 1,
    },
  ],
});

type QuizState = "intro" | "quiz" | "results";

export function QuizInterface({
  courseId,
  quizId,
}: {
  courseId: string;
  quizId: string;
}) {
  const quiz = getQuizData(quizId);

  const [quizState, setQuizState] = React.useState<QuizState>("intro");
  const [currentQuestion, setCurrentQuestion] = React.useState(0);
  const [selectedAnswers, setSelectedAnswers] = React.useState<(number | null)[]>(
    new Array(quiz.questions.length).fill(null)
  );
  const [timeRemaining, setTimeRemaining] = React.useState(quiz.timeLimit);
  const [showAnswer, setShowAnswer] = React.useState(false);

  // Timer
  React.useEffect(() => {
    if (quizState !== "quiz" || timeRemaining <= 0) return;

    const timer = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          setQuizState("results");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [quizState, timeRemaining]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const handleSelectAnswer = (optionIndex: number) => {
    if (showAnswer) return;
    const newAnswers = [...selectedAnswers];
    newAnswers[currentQuestion] = optionIndex;
    setSelectedAnswers(newAnswers);
  };

  const handleNextQuestion = () => {
    setShowAnswer(false);
    if (currentQuestion < quiz.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setQuizState("results");
    }
  };

  const handlePrevQuestion = () => {
    setShowAnswer(false);
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleCheckAnswer = () => {
    setShowAnswer(true);
  };

  const calculateScore = () => {
    let correct = 0;
    quiz.questions.forEach((q, index) => {
      if (selectedAnswers[index] === q.correctAnswer) {
        correct++;
      }
    });
    return {
      correct,
      total: quiz.questions.length,
      percentage: Math.round((correct / quiz.questions.length) * 100),
    };
  };

  const handleRestartQuiz = () => {
    setQuizState("intro");
    setCurrentQuestion(0);
    setSelectedAnswers(new Array(quiz.questions.length).fill(null));
    setTimeRemaining(quiz.timeLimit);
    setShowAnswer(false);
  };

  // Intro Screen
  if (quizState === "intro") {
    return (
      <div className="flex flex-col items-center justify-center min-h-[calc(100vh-3.5rem)] p-4">
        <Card className="w-full max-w-lg">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">{quiz.title}</CardTitle>
            <CardDescription>{quiz.description}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4 text-center">
              <div className="rounded-lg bg-secondary p-4">
                <p className="text-2xl font-bold">{quiz.questions.length}</p>
                <p className="text-sm text-muted-foreground">Questions</p>
              </div>
              <div className="rounded-lg bg-secondary p-4">
                <p className="text-2xl font-bold">{formatTime(quiz.timeLimit)}</p>
                <p className="text-sm text-muted-foreground">Temps limite</p>
              </div>
            </div>
            <div className="rounded-lg border border-border p-4">
              <h4 className="font-medium mb-2">Instructions</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>- Repondez a toutes les questions</li>
                <li>- Vous pouvez naviguer entre les questions</li>
                <li>- Le quiz se termine automatiquement a la fin du temps</li>
                <li>- Score minimum pour reussir: {quiz.passingScore}%</li>
              </ul>
            </div>
          </CardContent>
          <CardFooter className="flex flex-col gap-2">
            <Button className="w-full" size="lg" onClick={() => setQuizState("quiz")}>
              Commencer le quiz
            </Button>
            <Button variant="outline" className="w-full" asChild>
              <Link href={`/dashboard/courses/${courseId}`}>
                <ArrowLeft className="mr-2 size-4" />
                Retour au cours
              </Link>
            </Button>
          </CardFooter>
        </Card>
      </div>
    );
  }

  // Results Screen
  if (quizState === "results") {
    const score = calculateScore();
    const passed = score.percentage >= quiz.passingScore;

    return (
      <div className="flex flex-col items-center justify-center min-h-[calc(100vh-3.5rem)] p-4">
        <Card className="w-full max-w-lg">
          <CardHeader className="text-center">
            <div
              className={cn(
                "mx-auto mb-4 flex size-20 items-center justify-center rounded-full",
                passed ? "bg-chart-2/20" : "bg-destructive/20"
              )}
            >
              {passed ? (
                <Trophy className="size-10 text-chart-2" />
              ) : (
                <XCircle className="size-10 text-destructive" />
              )}
            </div>
            <CardTitle className="text-2xl">
              {passed ? "Felicitations!" : "Dommage..."}
            </CardTitle>
            <CardDescription>
              {passed
                ? "Vous avez reussi le quiz!"
                : "Vous n'avez pas atteint le score minimum."}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center">
              <p className="text-5xl font-bold">{score.percentage}%</p>
              <p className="text-muted-foreground">
                {score.correct}/{score.total} reponses correctes
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span>Score obtenu</span>
                <span className={passed ? "text-chart-2" : "text-destructive"}>
                  {score.percentage}%
                </span>
              </div>
              <Progress
                value={score.percentage}
                className={cn("h-3", passed ? "[&>div]:bg-chart-2" : "[&>div]:bg-destructive")}
              />
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>0%</span>
                <span className="flex items-center gap-1">
                  <span className="size-2 rounded-full bg-chart-3" />
                  {quiz.passingScore}% requis
                </span>
                <span>100%</span>
              </div>
            </div>

            {/* Answer Summary */}
            <div className="rounded-lg border border-border p-4">
              <h4 className="font-medium mb-3">Resume des reponses</h4>
              <div className="grid grid-cols-5 gap-2">
                {quiz.questions.map((q, index) => {
                  const isCorrect = selectedAnswers[index] === q.correctAnswer;
                  return (
                    <div
                      key={q.id}
                      className={cn(
                        "flex size-8 items-center justify-center rounded-md text-sm font-medium",
                        isCorrect
                          ? "bg-chart-2/20 text-chart-2"
                          : "bg-destructive/20 text-destructive"
                      )}
                    >
                      {index + 1}
                    </div>
                  );
                })}
              </div>
            </div>
          </CardContent>
          <CardFooter className="flex flex-col gap-2">
            <Button className="w-full" onClick={handleRestartQuiz}>
              <RotateCcw className="mr-2 size-4" />
              Refaire le quiz
            </Button>
            <Button variant="outline" className="w-full" asChild>
              <Link href={`/dashboard/courses/${courseId}`}>
                <Home className="mr-2 size-4" />
                Retour au cours
              </Link>
            </Button>
          </CardFooter>
        </Card>
      </div>
    );
  }

  // Quiz Screen
  const question = quiz.questions[currentQuestion];
  const selectedAnswer = selectedAnswers[currentQuestion];
  const isCorrect = selectedAnswer === question.correctAnswer;
  const answeredCount = selectedAnswers.filter((a) => a !== null).length;

  return (
    <div className="flex flex-col min-h-[calc(100vh-3.5rem)]">
      {/* Header */}
      <div className="sticky top-0 z-10 flex items-center justify-between border-b border-border bg-background px-4 py-3">
        <Button variant="ghost" size="sm" asChild>
          <Link href={`/dashboard/courses/${courseId}`}>
            <ArrowLeft className="mr-2 size-4" />
            Quitter
          </Link>
        </Button>

        <div className="flex items-center gap-4">
          <Badge variant="secondary">
            Question {currentQuestion + 1}/{quiz.questions.length}
          </Badge>
          <div
            className={cn(
              "flex items-center gap-2 rounded-lg px-3 py-1.5",
              timeRemaining < 60 ? "bg-destructive/20 text-destructive" : "bg-secondary"
            )}
          >
            <Clock className="size-4" />
            <span className="font-mono font-medium">{formatTime(timeRemaining)}</span>
          </div>
        </div>
      </div>

      {/* Progress */}
      <div className="px-4 py-2 border-b border-border bg-secondary/30">
        <div className="flex items-center gap-4">
          <Progress value={(answeredCount / quiz.questions.length) * 100} className="flex-1 h-2" />
          <span className="text-xs text-muted-foreground">
            {answeredCount}/{quiz.questions.length} repondues
          </span>
        </div>
      </div>

      {/* Question */}
      <div className="flex-1 flex flex-col items-center justify-center p-4">
        <Card className="w-full max-w-2xl">
          <CardHeader>
            <CardTitle className="text-lg">Question {currentQuestion + 1}</CardTitle>
            <CardDescription className="text-base text-foreground">
              {question.question}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-3">
              {question.options.map((option, index) => {
                const isSelected = selectedAnswer === index;
                const isCorrectOption = index === question.correctAnswer;

                let optionClass = "border-border hover:border-primary hover:bg-primary/5";
                if (showAnswer) {
                  if (isCorrectOption) {
                    optionClass = "border-chart-2 bg-chart-2/10";
                  } else if (isSelected && !isCorrectOption) {
                    optionClass = "border-destructive bg-destructive/10";
                  }
                } else if (isSelected) {
                  optionClass = "border-primary bg-primary/10";
                }

                return (
                  <button
                    key={index}
                    onClick={() => handleSelectAnswer(index)}
                    disabled={showAnswer}
                    className={cn(
                      "flex items-center gap-3 rounded-lg border-2 p-4 text-left transition-all",
                      optionClass,
                      showAnswer && "cursor-default"
                    )}
                  >
                    <div
                      className={cn(
                        "flex size-8 shrink-0 items-center justify-center rounded-full border-2 font-medium",
                        showAnswer && isCorrectOption
                          ? "border-chart-2 bg-chart-2 text-white"
                          : showAnswer && isSelected && !isCorrectOption
                          ? "border-destructive bg-destructive text-white"
                          : isSelected
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border"
                      )}
                    >
                      {showAnswer && isCorrectOption ? (
                        <CheckCircle2 className="size-4" />
                      ) : showAnswer && isSelected && !isCorrectOption ? (
                        <XCircle className="size-4" />
                      ) : (
                        String.fromCharCode(65 + index)
                      )}
                    </div>
                    <span className="flex-1">{option}</span>
                  </button>
                );
              })}
            </div>

            {showAnswer && (
              <div
                className={cn(
                  "mt-4 rounded-lg p-4",
                  isCorrect ? "bg-chart-2/10" : "bg-destructive/10"
                )}
              >
                <p className={cn("font-medium", isCorrect ? "text-chart-2" : "text-destructive")}>
                  {isCorrect ? "Correct!" : "Incorrect"}
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  La bonne reponse est: {question.options[question.correctAnswer]}
                </p>
              </div>
            )}
          </CardContent>
          <CardFooter className="flex justify-between">
            <Button
              variant="outline"
              onClick={handlePrevQuestion}
              disabled={currentQuestion === 0}
            >
              <ChevronLeft className="mr-2 size-4" />
              Precedent
            </Button>

            <div className="flex gap-2">
              {!showAnswer && selectedAnswer !== null && (
                <Button variant="secondary" onClick={handleCheckAnswer}>
                  Verifier
                </Button>
              )}
              <Button onClick={handleNextQuestion} disabled={selectedAnswer === null}>
                {currentQuestion === quiz.questions.length - 1 ? "Terminer" : "Suivant"}
                {currentQuestion < quiz.questions.length - 1 && (
                  <ChevronRight className="ml-2 size-4" />
                )}
              </Button>
            </div>
          </CardFooter>
        </Card>
      </div>

      {/* Question Navigation */}
      <div className="border-t border-border bg-background p-4">
        <div className="flex items-center justify-center gap-2 flex-wrap">
          {quiz.questions.map((_, index) => {
            const isAnswered = selectedAnswers[index] !== null;
            const isCurrent = index === currentQuestion;

            return (
              <button
                key={index}
                onClick={() => {
                  setShowAnswer(false);
                  setCurrentQuestion(index);
                }}
                className={cn(
                  "flex size-8 items-center justify-center rounded-md text-sm font-medium transition-colors",
                  isCurrent
                    ? "bg-primary text-primary-foreground"
                    : isAnswered
                    ? "bg-chart-2/20 text-chart-2"
                    : "bg-secondary hover:bg-secondary/80"
                )}
              >
                {index + 1}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
