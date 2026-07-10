import {
  getDashboardCards,
  getDisplayName,
  getRoleLabel,
} from "./dashboardDataSource";

export function buildDashboardViewModel(user) {
  return {
    displayName: getDisplayName(user),
    roleLabel: getRoleLabel(user?.type),
    cards: getDashboardCards(),
  };
}
