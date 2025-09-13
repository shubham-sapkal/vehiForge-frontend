import {
  IconAperture,
  IconCopy,
  IconLayoutDashboard,
  IconTypography
} from "@tabler/icons-react";

import { uniqueId } from "lodash";

const Menuitems = [
  {
    navlabel: true,
    subheader: "HOME",
  },

  {
    id: uniqueId(),
    title: "Dashboard",
    icon: IconLayoutDashboard,
    href: "/",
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
    subheader: " EXTRA",
  },
  {
    id: uniqueId(),
    title: "Sample Page",
    icon: IconAperture,
    href: "/sample-page",
  },

];

export default Menuitems;


