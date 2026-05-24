export type Country = {
  flags: {
    png: string;
  };
  name: {
    common: string;
    nativeName: {
      eng: {
        official: string;
        common: string;
      };
    };
  };
  official: string;

  capital: [];
  region: string;
  population: number;
};

export interface Countries {
  countries: Country[];
}
