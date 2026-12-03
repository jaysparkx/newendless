import {
  BanknotesIcon,
  BeakerIcon,
  BoltIcon,
  BuildingLibraryIcon,
  BuildingOffice2Icon,
  CogIcon,
  CpuChipIcon,
  CreditCardIcon,
  FireIcon,
  ShieldCheckIcon,
  ShoppingBagIcon,
  SunIcon,
} from "@heroicons/react/24/outline";

// "agricultrue" is the live route's spelling.
export const SECTORS = [
  { route: "oil", Icon: FireIcon, sections: ["nitrogen", "pipeline", "psc"] },
  { route: "energy", Icon: BoltIcon },
  { route: "infrastructure", Icon: BuildingOffice2Icon },
  { route: "industry", Icon: CogIcon },
  { route: "technology", Icon: CpuChipIcon },
  { route: "fintech", Icon: CreditCardIcon },
  { route: "finance", Icon: BanknotesIcon },
  { route: "commerce", Icon: ShoppingBagIcon },
  { route: "government", Icon: BuildingLibraryIcon },
  { route: "defense", Icon: ShieldCheckIcon },
  { route: "medical", Icon: BeakerIcon },
  { route: "agricultrue", Icon: SunIcon },
];
