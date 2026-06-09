export type Branch = {
  id: string;
  name: string;
  address: string;
  phone: string;
  hours: string;
};

export const branches: Branch[] = [
  {
    id: "branch-manila",
    name: "Manila Showroom",
    address: "123 North Avenue, Metro Manila",
    phone: "+63 900 111 0001",
    hours: "Mon-Sat, 9:00 AM-7:00 PM"
  },
  {
    id: "branch-quezon-city",
    name: "Quezon City Rental Hub",
    address: "88 Scout Drive, Quezon City",
    phone: "+63 900 111 0002",
    hours: "Daily, 8:00 AM-8:00 PM"
  },
  {
    id: "branch-laguna",
    name: "Laguna Service Point",
    address: "45 South Road, Laguna",
    phone: "+63 900 111 0003",
    hours: "Mon-Sat, 8:30 AM-6:00 PM"
  }
];
