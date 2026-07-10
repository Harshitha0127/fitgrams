export function getDashboardCards() {
  return [
    {
      id: "recipes",
      title: "Recipes",
      description: "Browse the recipe library and manage content.",
      icon: "📖",
      route: "/recipes",
      primary: true,
    },
    {
      id: "placeholder-1",
      title: "Placeholder",
      description: "Reserved for the next workspace section.",
      icon: "○",
      route: null,
      primary: false,
    },
    {
      id: "placeholder-2",
      title: "Placeholder",
      description: "Reserved for the next workspace section.",
      icon: "○",
      route: null,
      primary: false,
    },
    {
      id: "placeholder-3",
      title: "Placeholder",
      description: "Reserved for the next workspace section.",
      icon: "○",
      route: null,
      primary: false,
    },
  ];
}

export function getRoleLabel(role) {
  const roleMap = {
    ADMIN: "Admin workspace",
    USER: "Chef workspace",
    SUPERADMIN: "Super admin workspace",
  };

  return roleMap[role] ?? "Workspace";
}

export function getDisplayName(user) {
  return (
    user?.fullName ||
    user?.name ||
    user?.displayName ||
    user?.email?.split("@")[0] ||
    "Chef"
  );
}
