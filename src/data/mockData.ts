export interface Pet {
  id: string;
  name: string;
  species: "Cat" | "Dog";
  ageLabel: string;
  ageCategory: "Puppy (0-1 Year)" | "Young (1-3 Year)" | "Adult (3-7 Year)" | "Senior (7+Years)";
  size: "Small" | "Medium" | "Large";
  gender: "Female" | "Male";
  shortDesc: string;
  fullBio: string;
  image: string;
  location: string;
  vaccinated: boolean;
  neutered: boolean;
  healthStatus: string;
}

export const HOME_FEATURED_PETS: Pet[] = [
  {
    id: "pet-buddy",
    name: "Buddy",
    species: "Cat",
    ageLabel: "Cat  1 years Old",
    ageCategory: "Young (1-3 Year)",
    size: "Small",
    gender: "Male",
    shortDesc: "Friendly and playful, looking for a loving home.",
    fullBio:
      "Buddy is an affectionate ginger tabby who loves sunny window spots, chasing feather toys, and curling up beside people after playtime.",
    image: "/assets/d8aff.png",
    location: "Dhaka, Bangladesh",
    vaccinated: true,
    neutered: true,
    healthStatus: "Healthy & Fully Vaccinated",
  },
  {
    id: "pet-miki-home",
    name: "Miki",
    species: "Cat",
    ageLabel: "Cat  1 years Old",
    ageCategory: "Young (1-3 Year)",
    size: "Small",
    gender: "Female",
    shortDesc: "Friendly and playful, looking for a loving home.",
    fullBio:
      "Miki is a curious, gentle tabby who settled right into foster care. She gets along wonderfully with calm households and enjoys quiet cuddles.",
    image: "/assets/787da.png",
    location: "Dhaka, Bangladesh",
    vaccinated: true,
    neutered: true,
    healthStatus: "Healthy & Dewormed",
  },
  {
    id: "pet-dana-home",
    name: "Dana",
    species: "Dog",
    ageLabel: "Dog  3 years Old",
    ageCategory: "Adult (3-7 Year)",
    size: "Small",
    gender: "Female",
    shortDesc: "Friendly and playful, looking for a loving home.",
    fullBio:
      "Dana is a cheerful little poodle mix with a bright personality. She is house-trained, loves short walks, and greets everyone with a wagging tail.",
    image: "/assets/c18b4.png",
    location: "Dhaka, Bangladesh",
    vaccinated: true,
    neutered: true,
    healthStatus: "Healthy & Microchipped",
  },
];

export const ADOPTION_PETS: Pet[] = [
  {
    id: "adopt-miki",
    name: "Miki",
    species: "Cat",
    ageLabel: "Cat • 1 Year Old",
    ageCategory: "Young (1-3 Year)",
    size: "Small",
    gender: "Female",
    shortDesc:
      "Hi! I'm Miki, a playful and loving cat who enjoys cuddles and sunny naps. I'm ready to find my forever home!",
    fullBio:
      "Miki was rescued near Dhanmondi and has fully recovered in foster care. She is litter-trained, gentle with visitors, and loves interactive toys.",
    image: "/assets/8a9d1.png",
    location: "Dhaka",
    vaccinated: true,
    neutered: true,
    healthStatus: "Healthy & Ready for Adoption",
  },
  {
    id: "adopt-dana",
    name: "Dana",
    species: "Cat",
    ageLabel: "Kitten • 6 Months Old",
    ageCategory: "Puppy (0-1 Year)",
    size: "Small",
    gender: "Female",
    shortDesc:
      "Hi! I'm Dana, a playful and loving cat who enjoys cuddles and sunny naps. I'm ready to find my forever home!",
    fullBio:
      "Dana is an adorable orange kitten full of curiosity and purrs. She thrives in warm indoor homes and loves gentle playtime.",
    image: "/assets/8dfba.png",
    location: "Dhaka",
    vaccinated: true,
    neutered: false,
    healthStatus: "First Vaccines Complete",
  },
  {
    id: "adopt-miky",
    name: "Miky",
    species: "Dog",
    ageLabel: "Dog • 2 Years Old",
    ageCategory: "Young (1-3 Year)",
    size: "Medium",
    gender: "Male",
    shortDesc:
      "Hi! I'm Miky, a playful and loving dog who enjoys cuddles and outdoor walks. I'm ready to find my forever home!",
    fullBio:
      "Miky is an energetic, loyal companion who loves outdoor walks and belly rubs. He knows basic commands and responds quickly to positive reinforcement.",
    image: "/assets/731a4.png",
    location: "Dhaka",
    vaccinated: true,
    neutered: true,
    healthStatus: "Healthy & Fully Vaccinated",
  },
  {
    id: "adopt-buddy",
    name: "Buddy",
    species: "Cat",
    ageLabel: "Cat • 1 Year Old",
    ageCategory: "Young (1-3 Year)",
    size: "Small",
    gender: "Male",
    shortDesc:
      "Hi! I'm Buddy, a warm-hearted ginger cat who loves afternoon sunbeams and friendly company.",
    fullBio:
      "Buddy enjoys lounging near windows and chasing wand toys. He is calm, affectionate, and well-socialized.",
    image: "/assets/d8aff.png",
    location: "Dhaka",
    vaccinated: true,
    neutered: true,
    healthStatus: "Healthy & Ready",
  },
  {
    id: "adopt-coco",
    name: "Coco",
    species: "Dog",
    ageLabel: "Dog • 4 Years Old",
    ageCategory: "Adult (3-7 Year)",
    size: "Small",
    gender: "Female",
    shortDesc:
      "Hi! I'm Coco, a polite and affectionate companion looking for a cozy home and daily walks.",
    fullBio:
      "Coco is gentle, quiet indoors, and great with families. She recovered smoothly after rehabilitation.",
    image: "/assets/c18b4.png",
    location: "Chattogram",
    vaccinated: true,
    neutered: true,
    healthStatus: "Healthy & Microchipped",
  },
  {
    id: "adopt-bruno",
    name: "Bruno",
    species: "Dog",
    ageLabel: "Dog • 8 Years Old",
    ageCategory: "Senior (7+Years)",
    size: "Large",
    gender: "Male",
    shortDesc:
      "Hi! I'm Bruno, a gentle senior dog who enjoys peaceful strolls and relaxing by your side.",
    fullBio:
      "Bruno is a calm, wise, and deeply loyal senior dog looking for a quiet home to spend his golden years.",
    image: "/assets/60197.png",
    location: "Dhaka",
    vaccinated: true,
    neutered: true,
    healthStatus: "Senior Wellness Checked",
  },
];

export interface RescueCase {
  id: string;
  animal: string;
  reportedBy: string;
  location: string;
  assignedRescuer: string;
  date: string;
  priority: "High" | "Medium" | "Low";
  status: "Under Treatment" | "Verified" | "Rescued" | "In Progress" | "Pending" | "Active" | "Completed";
  description: string;
  image: string;
  stepIndex: number; // 0..5 for user, 0..3 for rescuer
}

export const RESCUE_CASES: RescueCase[] = [
  {
    id: "#PC-1048",
    animal: "Dog",
    reportedBy: "Salwa",
    location: "Dhaka",
    assignedRescuer: "Bushra",
    date: "04 Dec 2026",
    priority: "High",
    status: "Under Treatment",
    description: "Brown Puppy found near the main road",
    image: "/assets/b9dc0.png",
    stepIndex: 3,
  },
  {
    id: "#PC-1047",
    animal: "Cat",
    reportedBy: "Sadia",
    location: "Dhaka",
    assignedRescuer: "Tamima",
    date: "04 Dec 2026",
    priority: "Medium",
    status: "Verified",
    description: "Injured stray cat near Banani bridge",
    image: "/assets/60197.png",
    stepIndex: 1,
  },
  {
    id: "#PC-1046",
    animal: "Puppy",
    reportedBy: "Nusaiba",
    location: "Dhaka",
    assignedRescuer: "Mim",
    date: "04 Dec 2026",
    priority: "Low",
    status: "Rescued",
    description: "Abandoned puppy rescued safely in Mirpur",
    image: "/assets/2a60d.png",
    stepIndex: 2,
  },
];

export const ADMIN_RESCUE_CASES: RescueCase[] = [
  {
    id: "RC-001",
    animal: "Cat",
    reportedBy: "Salwa",
    location: "Dhaka",
    assignedRescuer: "Bushra",
    date: "04 Dec 2026",
    priority: "High",
    status: "Active",
    description: "Stray cat with minor paw injury in Dhanmondi.",
    image: "/assets/b9dc0.png",
    stepIndex: 2,
  },
  {
    id: "RC-002",
    animal: "Dog",
    reportedBy: "Sadia",
    location: "Dhaka",
    assignedRescuer: "Tamima",
    date: "04 Dec 2026",
    priority: "High",
    status: "Pending",
    description: "Limping street dog spotted near Gulshan circle.",
    image: "/assets/60197.png",
    stepIndex: 0,
  },
  {
    id: "RC-003",
    animal: "Cat",
    reportedBy: "Nusaiba",
    location: "Dhaka",
    assignedRescuer: "Mim",
    date: "04 Dec 2026",
    priority: "Medium",
    status: "Completed",
    description: "Kitten rescued and placed into foster rehabilitation.",
    image: "/assets/2a60d.png",
    stepIndex: 5,
  },
  {
    id: "RC-004",
    animal: "Cat",
    reportedBy: "Mili",
    location: "Dhaka",
    assignedRescuer: "Tasnima",
    date: "04 Dec 2026",
    priority: "Medium",
    status: "Active",
    description: "Dehydrated cat rescued from construction site.",
    image: "/assets/b9dc0.png",
    stepIndex: 3,
  },
];

export interface VolunteerTask {
  id: string;
  title: string;
  location: string;
  date: string;
  volunteersNeeded: number;
  status: "Assigned" | "In Progress" | "Completed" | "Open";
  progress: number;
  image: string;
  details: string;
}

export const VOLUNTEER_TASKS: VolunteerTask[] = [
  {
    id: "VT-001",
    title: "Animal Feeding Support",
    location: "Dhaka",
    date: "Dec 06, 2026",
    volunteersNeeded: 3,
    status: "Assigned",
    progress: 25,
    image: "/assets/d9384.png",
    details: "Morning and evening feeding rounds for rescued dogs and cats at the Dhaka shelter.",
  },
  {
    id: "VT-002",
    title: "Shelter Cleaning",
    location: "Dhaka",
    date: "Dec 07, 2026",
    volunteersNeeded: 2,
    status: "In Progress",
    progress: 50,
    image: "/assets/96ef4.png",
    details: "Sanitizing kennels, replacing bedding, and organizing recovery enclosures.",
  },
  {
    id: "VT-003",
    title: "Animal Care Assistance",
    location: "Dhaka",
    date: "Dec 08, 2026",
    volunteersNeeded: 4,
    status: "Completed",
    progress: 100,
    image: "/assets/54f97.png",
    details: "Socialization, grooming, and gentle exercise for recovering puppies and cats.",
  },
];

export interface MedicalCase {
  id: string;
  caseId: string;
  location: string;
  animal: string;
  condition: string;
  arrivalDate: string;
  image: string;
  notes: string;
}

export const MEDICAL_CASES: MedicalCase[] = [
  {
    id: "mc-1",
    caseId: "Case #MC-001",
    location: "Dhaka",
    animal: "Dog",
    condition: "Leg Injury",
    arrivalDate: "Dec 01, 2026",
    image: "/assets/526b6.png",
    notes: "Right hind leg splint applied; responding well to anti-inflammatory medication.",
  },
  {
    id: "mc-2",
    caseId: "Case #MC-002",
    location: "Dhaka",
    animal: "Cat",
    condition: "Skin Infection",
    arrivalDate: "Dec 01, 2026",
    image: "/assets/f8908.png",
    notes: "Topical antifungal regimen twice daily; fur regrowth visible.",
  },
  {
    id: "mc-3",
    caseId: "Case #MC-003",
    location: "Dhaka",
    animal: "Puppy",
    condition: "Malnutrition",
    arrivalDate: "Dec 01, 2026",
    image: "/assets/49438.png",
    notes: "High-protein recovery diet and vitamin supplementation in progress.",
  },
];

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: "General User" | "Rescuer" | "Veterinarian" | "Volunteer" | "Rehab Center" | "Admin";
  status: "Active" | "Inactive";
}

export const ADMIN_USERS: AdminUser[] = [
  { id: "U-001", name: "Taskia Tahsin", email: "taskia@gmail.com", role: "General User", status: "Active" },
  { id: "U-002", name: "Bushra", email: "bushra@gmail.com", role: "Rescuer", status: "Active" },
  { id: "U-003", name: "Tasnima", email: "tasnima@gmail.com", role: "Veterinarian", status: "Active" },
  { id: "U-004", name: "Tamima", email: "tamima@gmail.com", role: "Volunteer", status: "Active" },
];

export interface AdoptionApplication {
  id: string;
  animal: string;
  applicant: string;
  location: string;
  date: string;
  status: "Approved" | "Pending" | "Completed" | "Rejected";
}

export const ADMIN_ADOPTIONS: AdoptionApplication[] = [
  { id: "AD-001", animal: "Cat", applicant: "Maisha", location: "Dhaka", date: "04 Dec 2026", status: "Approved" },
  { id: "AD-002", animal: "Dog", applicant: "Sadia", location: "Dhaka", date: "04 Dec 2026", status: "Pending" },
  { id: "AD-003", animal: "Cat", applicant: "Nusaiba", location: "Dhaka", date: "04 Dec 2026", status: "Completed" },
  { id: "AD-004", animal: "Cat", applicant: "Mili", location: "Dhaka", date: "04 Dec 2026", status: "Approved" },
];

export interface DonationRecord {
  id: string;
  donor: string;
  amount: string;
  location: string;
  date: string;
  status: "Completed" | "Pending" | "Failed";
}

export const ADMIN_DONATIONS: DonationRecord[] = [
  { id: "DN-001", donor: "Nusaiba", amount: "৳1,000", location: "Dhaka", date: "04 Dec 2026", status: "Completed" },
  { id: "DN-002", donor: "Maisha", amount: "৳1,000", location: "Dhaka", date: "04 Dec 2026", status: "Pending" },
  { id: "DN-003", donor: "Sadia", amount: "৳1,000", location: "Dhaka", date: "04 Dec 2026", status: "Failed" },
  { id: "DN-004", donor: "Mili", amount: "৳1,000", location: "Dhaka", date: "04 Dec 2026", status: "Completed" },
];

export const FAQ_ITEMS = [
  {
    q: "How can I report an injured or abandoned animal?",
    a: "Click 'Report an Animal' in the top hero or navigation menu, fill in the animal type, urgency level, condition description, optional photos, and exact location. Our nearest rescuer is notified right away.",
  },
  {
    q: "How can I track my reported rescue case?",
    a: "Sign in to your General User Dashboard to view live case stages from Reported, Verified, and Rescued through Medical Treatment, Rehabilitation, and Adoption.",
  },
  {
    q: "Can I volunteer with AnimalCare?",
    a: "Yes! Create an account or sign in to the Volunteer Dashboard to browse available tasks like feeding support, shelter cleaning, and animal care assistance, then click Apply Now.",
  },
  {
    q: "How can I adopt an animal?",
    a: "Visit the Adoption Page, filter by age, size, or gender, review the pet's details, and submit an Adoption Request form. Our team will review your application and contact you shortly.",
  },
];
