import { Switch, Route, Link, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Dictionary from "@/pages/Dictionary";
import Flashcards from "@/pages/Flashcards";

function Navigation() {
  const [location] = useLocation();

  return (
    <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <h1 className="text-xl font-bold">Dico Russe Étudiant</h1>
          
          <div className="flex gap-1">
            <Link href="/">
              <a
                data-testid="link-dictionary"
                className={`px-6 py-2 rounded-md font-medium transition-colors ${
                  location === '/'
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover-elevate active-elevate-2'
                }`}
              >
                Dictionnaire
              </a>
            </Link>
            <Link href="/flashcards">
              <a
                data-testid="link-flashcards"
                className={`px-6 py-2 rounded-md font-medium transition-colors ${
                  location === '/flashcards'
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover-elevate active-elevate-2'
                }`}
              >
                Apprentissage
              </a>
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
        <Navigation />
        <Router />
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
