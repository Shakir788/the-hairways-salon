export interface ServiceItem {
  name: string;
  price: number | string;
}

export interface ComboItem {
  name: string;
  price: number;
  includes: string[];
}

export interface ServicesData {
  hair: ServiceItem[];
  skin: ServiceItem[];
  combos: ComboItem[];
}