
import { Calendar, Package, DollarSign, AlertTriangle, MessageSquare } from "lucide-react";

export const navItems = [
  {
    title: "Schedule",
    to: "/",
    icon: <Calendar className="h-4 w-4" />,
  },
  {
    title: "Dress Inventory",
    to: "/inventory",
    icon: <Package className="h-4 w-4" />,
  },
  {
    title: "Rental Requests",
    to: "/rental-requests",
    icon: <MessageSquare className="h-4 w-4" />,
  },
  {
    title: "Rental Tracking",
    to: "/rental-tracking",
    icon: <DollarSign className="h-4 w-4" />,
  },
  {
    title: "Damages",
    to: "/damages", 
    icon: <AlertTriangle className="h-4 w-4" />,
  },
  {
    title: "Finances",
    to: "/finances",
    icon: <DollarSign className="h-4 w-4" />,
  },
];
