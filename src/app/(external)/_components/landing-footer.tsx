import { ArrowUp } from "lucide-react";

import { AppLogo } from "@/components/app-logo";
import { Button } from "@/components/ui/button";
import { APP_CONFIG } from "@/config/app-config";

export function LandingFooter() {
  return (
    <footer className="flex flex-col items-center justify-between gap-2 py-5 text-sm leading-6 sm:flex-row sm:py-6">
      <div className="flex items-center gap-2 sm:gap-2.5">
        <AppLogo className="size-5 shrink-0" />
        <p className="text-muted-foreground">{APP_CONFIG.copyright}</p>
      </div>
      <div className="text-muted-foreground flex items-center gap-2">
        <Button asChild variant="ghost" size="icon">
          <a href="#top" aria-label="Back to top">
            <ArrowUp aria-hidden />
          </a>
        </Button>
      </div>
    </footer>
  );
}
