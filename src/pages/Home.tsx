import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import MacroPieChart, { type Macro } from "../components/charts/MacroPieChart";
import Page from "../components/layout/Page";
import { Card, CardBody, CardHeader } from "../components/ui/Card";
import Button from "../components/ui/Button";
import Progress from "../components/ui/Progress";
import ThemeToggle from "../components/ui/ThemeToggle";
import { supabase } from "../lib/supabaseClient";

type Props = {};

const Home = (_props: Props) => {
  const navigate = useNavigate();
  const [isSigningOut, setIsSigningOut] = useState(false);

  const macros = useMemo<Macro[]>(
    () => [
      { label: "Protein", grams: 120, className: "fill-emerald-500" },
      { label: "Carbs", grams: 210, className: "fill-sky-500" },
      { label: "Fat", grams: 70, className: "fill-rose-500" },
    ],
    [],
  );

  const stepsDone = 6200;
  const stepsGoal = 8000;
  const stepsPct = Math.round((stepsDone / stepsGoal) * 100);

  async function handleSignOut() {
    try {
      setIsSigningOut(true);
      sessionStorage.removeItem("token");
      await supabase.auth.signOut();
      navigate("/", { replace: true });
    } finally {
      setIsSigningOut(false);
    }
  }

  return (
    <Page
      title="Hi Farhaan"
      right={
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button
            variant="secondary"
            onClick={handleSignOut}
            disabled={isSigningOut}
          >
            {isSigningOut ? "Signing out..." : "Sign out"}
          </Button>
        </div>
      }
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader
            title="Macros"
            subtitle="Protein, carbs, and fat breakdown."
          />
          <CardBody>
            <MacroPieChart macros={macros} />
          </CardBody>
        </Card>

        <Card>
          <CardHeader
            title="Steps goal"
            subtitle="Keep moving — small wins add up."
          />
          <CardBody className="space-y-4">
            <div className="flex items-baseline justify-between">
              <div className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
                {stepsDone.toLocaleString()}
              </div>
              <div className="text-sm text-slate-600 dark:text-slate-300">
                / {stepsGoal.toLocaleString()} steps
              </div>
            </div>
            <Progress value={stepsPct} />
            <div className="text-sm text-slate-600 dark:text-slate-300">
              {stepsPct}% of today’s goal
            </div>
          </CardBody>
        </Card>
      </div>
    </Page>
  );
};

export default Home;
