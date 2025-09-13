export const AUTH_MODES = {
  LOGIN: "login",
  SIGN_UP: "signUp",
} as const;

export const AUTH_METHODS = {
  EMAIL_PASSWORD: "email_password",
  GOOGLE: "google",
} as const;

export const AUTH_CONFIG = {
  [AUTH_MODES.LOGIN]: {
    title: "Welcome back",
    description: "Login with your Google account",
    googleButtonText: "Login with Google",
    submitButtonText: "Login",
    linkText: "Don't have an account?",
    linkAction: "Sign up",
    linkPath: "/signup",
    showForgotPassword: true,
    showConfirmPassword: false,
  },
  [AUTH_MODES.SIGN_UP]: {
    title: "Create an account",
    description: "Create an account to get started",
    googleButtonText: "Sign up with Google",
    submitButtonText: "Sign up",
    linkText: "Already have an account?",
    linkAction: "Login",
    linkPath: "/login",
    showForgotPassword: false,
    showConfirmPassword: true,
  },
} as const;
