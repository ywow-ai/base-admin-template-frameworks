type NavItem = {
  name: string;
  path?: string;
};

export const navItems: (NavItem & { subItems?: NavItem[] })[] = [
  { name: "Dashboard", path: "/" },
  {
    name: "Management",
    subItems: [
      { name: "Users", path: "/users" },
      { name: "Roles", path: "/roles" },
      { name: "Permissions", path: "/permissions" },
    ],
  },
  {
    name: "E-Commerce",
    subItems: [
      { name: "Products", path: "/products" },
      { name: "Categories", path: "/categories" },
      { name: "Orders", path: "/orders" },
      { name: "Transactions", path: "/transactions" },
      { name: "Reports", path: "/reports" },
    ],
  },
  {
    name: "Content",
    subItems: [
      { name: "Blog Posts", path: "/posts" },
      { name: "Media Library", path: "/media" },
      { name: "Comments", path: "/comments" },
      { name: "Tags", path: "/tags" },
    ],
  },
  {
    name: "Analytics",
    subItems: [
      { name: "Sales", path: "/analytics/sales" },
      { name: "Traffic", path: "/analytics/traffic" },
      { name: "Engagement", path: "/analytics/engagement" },
    ],
  },
  {
    name: "Support",
    subItems: [
      { name: "Tickets", path: "/support/tickets" },
      { name: "FAQs", path: "/support/faqs" },
      { name: "Contact", path: "/support/contact" },
    ],
  },
  { name: "Settings", path: "/settings" },
  { name: "Profile", path: "/profile" },
];
