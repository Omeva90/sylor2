export type Lead = {
  id: string;
  name: string;
  service: string;
  city: string;
  createdAt: string; // ISO date
  status: "New" | "Contacted" | "Booked" | "Closed" | "Lost";
  value?: number; // optional est. revenue
};

export const leads: Lead[] = [
  { id: "L-1001", name: "John D.", service: "Kitchen Remodel", city: "Winnetka", createdAt: "2025-10-15", status: "New", value: 12000 },
  { id: "L-1002", name: "Anna R.", service: "Bathroom Remodel", city: "Encino", createdAt: "2025-10-16", status: "Booked", value: 8000 },
  { id: "L-1003", name: "Mike S.", service: "Roof Repair", city: "Woodland Hills", createdAt: "2025-10-17", status: "Contacted", value: 3200 },
  { id: "L-1004", name: "Sara P.", service: "Painting", city: "Calabasas", createdAt: "2025-10-18", status: "Closed", value: 5400 },
  { id: "L-1005", name: "Owen L.", service: "ADU Build", city: "Tarzana", createdAt: "2025-10-19", status: "Booked", value: 19000 },
  { id: "L-1006", name: "Nina K.", service: "Full Home Remodel", city: "Reseda", createdAt: "2025-10-19", status: "New", value: 38000 },
];