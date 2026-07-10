import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../store/AuthContext";
import { buildDashboardViewModel } from "./dashboardController";

const useDashboardStore = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const viewModel = useMemo(() => buildDashboardViewModel(user), [user]);

  const handleCardClick = (route) => {
    if (!route) {
      return;
    }

    navigate(route);
  };

  return {
    ...viewModel,
    handleCardClick,
  };
};

export default useDashboardStore;
