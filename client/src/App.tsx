import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { I18nextProvider } from "react-i18next";
import i18n from "./lib/i18n";

// Pages
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Cities from "./pages/Cities";
import Incidents from "./pages/Incidents";
import TacticalMap from "./pages/TacticalMap";
import AuthorityWatch from "./pages/AuthorityWatch";
import SecureChat from "./pages/SecureChat";
import ReportIncident from "./pages/ReportIncident";
import DeployCity from "./pages/DeployCity";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/dashboard" component={Dashboard} />
      <Route path="/cities" component={Cities} />
      <Route path="/incidents" component={Incidents} />
      <Route path="/map" component={TacticalMap} />
      <Route path="/authority" component={AuthorityWatch} />
      <Route path="/chat" component={SecureChat} />
      <Route path="/report" component={ReportIncident} />
      <Route path="/deploy" component={DeployCity} />
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <I18nextProvider i18n={i18n}>
        <ThemeProvider defaultTheme="dark">
          <TooltipProvider>
            <Toaster />
            <Router />
          </TooltipProvider>
        </ThemeProvider>
      </I18nextProvider>
    </ErrorBoundary>
  );
}

export default App;
