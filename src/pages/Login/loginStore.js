import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../store/AuthContext";
import { AUTH_STORAGE_KEY } from "../../constants/authStorageKey";
import { loginController } from "./loginController";

const useLoginStore = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const resetError = () => setError("");

  const handleLogin = async () => {
    resetError();

    if (!email || !password) {
      setError("Email and password are required.");
      return;
    }

    setLoading(true);

    try {
      const userData = await loginController(email, password);

      login(userData);
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(userData));
      navigate("/dashboard");
    } catch (err) {
      setError(err.message || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return {
    email,
    setEmail,
    password,
    setPassword,
    loading,
    error,
    handleLogin,
  };
};

export default useLoginStore;
