import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Dictionary from "@/pages/Dictionary";
import Flashcards from "@/pages/Flashcards";
import Vocabulary from "@/pages/Vocabulary";
import AnimatedBackground from "@/components/AnimatedBackground";
import ThemeProvider from "@/components/ThemeProvider";

function Navigation() {
  const [location, setLocation] = useLocation();

  return (
    <nav className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/60 shadow-sm">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-14 sm:h-16">
          <h1 className="text-lg sm:text-xl font-bold bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
            Dico Russe Étudiant
          </h1>
          
          <div className="flex gap-1 overflow-x-auto">
            <button
              onClick={() => setLocation('/')}
              data-testid="link-dictionary"
              className={`px-3 sm:px-6 py-2 rounded-md text-sm sm:text-base font-medium transition-all whitespace-nowrap ${
                location === '/'
                  ? 'bg-primary text-primary-foreground shadow-md'
                  : 'text-muted-foreground hover-elevate active-elevate-2'
              }`}
            >
              <span className="hidden sm:inline">Dictionnaire</span>
              <span className="sm:hidden">Dico</span>
            </button>
            <button
              onClick={() => setLocation('/flashcards')}
              data-testid="link-flashcards"
              className={`px-3 sm:px-6 py-2 rounded-md text-sm sm:text-base font-medium transition-all whitespace-nowrap ${
                location === '/flashcards'
                  ? 'bg-primary text-primary-foreground shadow-md'
                  : 'text-muted-foreground hover-elevate active-elevate-2'
              }`}
            >
              <span className="hidden sm:inline">Apprentissage</span>
              <span className="sm:hidden">Apprendre</span>
            </button>
            <button
              onClick={() => setLocation('/vocabulary')}
              data-testid="link-vocabulary"
              className={`px-3 sm:px-6 py-2 rounded-md text-sm sm:text-base font-medium transition-all whitespace-nowrap ${
                location === '/vocabulary'
                  ? 'bg-primary text-primary-foreground shadow-md'
                  : 'text-muted-foreground hover-elevate active-elevate-2'
              }`}
            >
              <span className="hidden sm:inline">Vocabulaire</span>
              <span className="sm:hidden">Vocab</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Dictionary} />
      <Route path="/flashcards" component={Flashcards} />
      <Route path="/vocabulary" component={Vocabulary} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <TooltipProvider>
          <AnimatedBackground />
          <Navigation />
          <Router />
          <Toaster />
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
