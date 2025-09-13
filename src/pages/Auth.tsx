import { AuthForm } from "@/components/auth-form";
import type { AuthMode } from "@/types";

interface AuthProps {
  mode?: AuthMode;
}

export function Auth({ mode }: AuthProps) {
  return (
    <div className="h-svh flex items-center justify-center">
      <AuthForm mode={mode} />
    </div>
  );
}
