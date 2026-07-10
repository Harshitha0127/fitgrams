import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { splashController } from "./splashController";

const useSplashStore = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      navigate(splashController(), { replace: true });
      setLoading(false);
    }, 500);

    return () => window.clearTimeout(timeoutId);
  }, [navigate]);

  return { loading };
};

export default useSplashStore;
