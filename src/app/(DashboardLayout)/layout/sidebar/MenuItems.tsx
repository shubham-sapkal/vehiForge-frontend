import {
  IconAperture,
  IconCopy,
  IconLayoutDashboard,
  IconTypography
} from "@tabler/icons-react";

import { uniqueId } from "lodash";

const Menuitems = [
  {
    id: uniqueId(),
    title: "Dashboard",
    icon: IconLayoutDashboard,
    href: "/",
  },
  {
    navlabel: true,
    subheader: "Booking",
  },
  {
    id: uniqueId(),
    title: "Book Vehicle",
    icon: IconTypography,
    href: "",
  },
  {
    id: uniqueId(),
    title: "Booking List",
    icon: IconTypography,
    href: "",
  },
  {
    navlabel: true,
    subheader: "Configurator",
  },
  {
    id: uniqueId(),
    title: "Vehicle Configuration",
    icon: IconTypography,
    href: "",
  },
  {
    id: uniqueId(),
    title: "Parts Master",
    icon: IconCopy,
    href: "",
  },
  {
    navlabel: true,
    subheader: "ADMIN",
  },
  {
    id: uniqueId(),
    title: "Services Status",
    icon: IconAperture,
    href: "",
  },
  {
    id: uniqueId(),
    title: "Users List",
    icon: IconAperture,
    href: "/admin/user-list",
  },
  {
    navlabel: true,
    subheader: "EXTRA",
  },
  {
    id: uniqueId(),
    title: "Sample Page",
    icon: IconAperture,
    href: "/sample-page",
  },

];

export default Menuitems;


