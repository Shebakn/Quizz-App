import { Country } from "@/data/countries";

export interface User {
  name: string;
  country: Country;
  language?: string;
}
