import { Switch, Route, Link, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Dictionary from "@/pages/Dictionary";
import Flashcards from "@/pages/Flashcards";
import AnimatedBackground from "@/components/AnimatedBackground";

function Navigation() {
  const [location] = useLocation();

  return (
    <nav className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/60 shadow-sm">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-14 sm:h-16">
          <h1 className="text-lg sm:text-xl font-bold bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
            Dico Russe Étudiant
          </h1>
          
          <div className="flex gap-1">
            <Link
              href="/"
              data-testid="link-dictionary"
              className={`px-3 sm:px-6 py-2 rounded-md text-sm sm:text-base font-medium transition-all ${
                location === '/'
                  ? 'bg-primary text-primary-foreground shadow-md'
                  : 'text-muted-foreground hover-elevate active-elevate-2'
              }`}
            >
              <span className="hidden sm:inline">Dictionnaire</span>
              <span className="sm:hidden">Dico</span>
            </Link>
            <Link
              href="/flashcards"
              data-testid="link-flashcards"
              className={`px-3 sm:px-6 py-2 rounded-md text-sm sm:text-base font-medium transition-all ${
                location === '/flashcards'
                  ? 'bg-primary text-primary-foreground shadow-md'
                  : 'text-muted-foreground hover-elevate active-elevate-2'
              }`}
            >
              <span className="hidden sm:inline">Apprentissage</span>
              <span className="sm:hidden">Apprendre</span>
            </Link>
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
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <AnimatedBackground />
        <Navigation />
        <Router />
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
