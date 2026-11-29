import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Panel from "@/components/Panel";
import { usePageTitle } from "@/hooks/usePageTitle";

export default function NotFound() {
  usePageTitle("Page not found");

  return (
    <Panel title="404: page not found" description="That page isn't on any shelf.">
      <Button asChild>
        <Link to="/">Go to my shelf</Link>
      </Button>
    </Panel>
  );
}
