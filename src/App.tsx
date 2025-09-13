import { BrowserRouter, Route, Routes } from "react-router";
import "./App.css";
import { Auth } from "./pages/Auth";
import { AUTH_MODES } from "./constants";
import { EmployeeHome } from "./pages/EmployeeHome";
import { AuthProvider } from "./providers/AuthProvider";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<EmployeeHome />} />
          <Route path="/login" element={<Auth mode={AUTH_MODES.LOGIN} />} />
          <Route path="/signup" element={<Auth mode={AUTH_MODES.SIGN_UP} />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
