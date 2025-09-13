import { AuthContext } from "@/contexts/authContext";
import { useContext } from "react";

export function EmployeeHome() {
  const { user, isLoading, isAuthenticated } = useContext(AuthContext);
  console.log(user, isLoading, isAuthenticated);

  return (
    <>
      {isAuthenticated && (
        <div>
          <h1>Employee Home</h1>
          <p>Welcome, {user?.email}</p>
        </div>
      )}
    </>
  );
}
