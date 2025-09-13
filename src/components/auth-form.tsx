import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { AuthMode } from "@/types";
import { AUTH_MODES, AUTH_CONFIG } from "@/constants";
import { Link, Navigate } from "react-router";
import googleLogo from "../assets/google-logo.svg";
import { useContext, useState } from "react";
import { AuthContext } from "@/contexts/authContext";

interface AuthFormProps extends React.ComponentProps<"div"> {
  mode?: AuthMode;
}

export function AuthForm({
  className,
  mode = AUTH_MODES.LOGIN,
  ...props
}: AuthFormProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { loginWithEmailAndPassword, isAuthenticated, isLoading } =
    useContext(AuthContext);

  const config = AUTH_CONFIG[mode];

  if (isAuthenticated) {
    return <Navigate to="/" />;
  }

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card>
        <CardHeader className="text-center">
          <CardTitle className="text-xl">{config.title}</CardTitle>
          <CardDescription>{config.description}</CardDescription>
        </CardHeader>
        <CardContent>
          <form
            onSubmit={(e) => {
              e.preventDefault();
            }}
          >
            <div className="grid gap-6">
              <div className="flex flex-col gap-4">
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => {}}
                  disabled={isLoading}
                >
                  <img
                    src={googleLogo}
                    alt="Google logo"
                    className="h-3 aspect-square"
                  />
                  {config.googleButtonText}
                </Button>
              </div>
              <div className="after:border-border relative text-center text-sm after:absolute after:inset-0 after:top-1/2 after:z-0 after:flex after:items-center after:border-t">
                <span className="bg-card text-muted-foreground relative z-10 px-2">
                  Or continue with
                </span>
              </div>
              <div className="grid gap-6">
                <div className="grid gap-3">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={isLoading}
                  />
                </div>
                <div className="grid gap-3">
                  <div className="flex items-center">
                    <Label htmlFor="password">Password</Label>
                    {config.showForgotPassword && (
                      <a
                        href="#"
                        className="ml-auto text-sm underline-offset-4 hover:underline"
                      >
                        Forgot your password?
                      </a>
                    )}
                  </div>
                  <Input
                    id="password"
                    type="password"
                    required
                    value={password}
                    disabled={isLoading}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
                {config.showConfirmPassword && (
                  <div className="grid gap-3">
                    <Label htmlFor="confirm-password">Confirm Password</Label>
                    <Input
                      id="confirm-password"
                      type="password"
                      required
                      disabled={isLoading}
                    />
                  </div>
                )}
                <Button
                  type="submit"
                  className="w-full"
                  onClick={async () => {
                    if (mode === AUTH_MODES.LOGIN) {
                      await loginWithEmailAndPassword(email, password);
                    }
                  }}
                  disabled={isLoading}
                >
                  {isLoading ? "Loading..." : config.submitButtonText}
                </Button>
              </div>
              <div className="text-center text-sm">
                {config.linkText}{" "}
                <Link
                  to={{ pathname: config.linkPath }}
                  className="underline underline-offset-4"
                >
                  {config.linkAction}
                </Link>
              </div>
            </div>
          </form>
        </CardContent>
      </Card>
      <div className="text-muted-foreground *:[a]:hover:text-primary text-center text-xs text-balance *:[a]:underline *:[a]:underline-offset-4">
        By clicking continue, you agree to our <a href="#">Terms of Service</a>{" "}
        and <a href="#">Privacy Policy</a>.
      </div>
    </div>
  );
}
