import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useWaitlist } from "./waitlist-context";

type ButtonProps = React.ComponentProps<typeof Button>;

/** The single entry point to the waitlist flow — reuse everywhere. */
export function JoinWaitlistButton({
  children = "Join Waitlist",
  ...props
}: Omit<ButtonProps, "onClick">) {
  const { openWaitlist } = useWaitlist();
  return (
    <Button onClick={openWaitlist} {...props}>
      {children}
      <ArrowRight className="ml-2 h-4 w-4" aria-hidden />
    </Button>
  );
}
