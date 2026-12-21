import "./chunk-FMGVFGPW.js";

// src/app/features/admin/admin.routes.ts
var ADMIN_ROUTES = [
  {
    path: "",
    redirectTo: "shops",
    pathMatch: "full"
  },
  {
    path: "shops",
    loadComponent: () => import("./chunk-M7C4U224.js").then((m) => m.AdminShopsComponent)
  },
  {
    path: "announcements",
    loadComponent: () => import("./chunk-5IWOSIFG.js").then((m) => m.AdminAnnouncementsComponent)
  }
];
export {
  ADMIN_ROUTES
};
//# debugId=f04645f1-dac9-5023-873b-4f42e5ab06e4
//# sourceMappingURL=chunk-XM2EM3RJ.js.map
