export type Capital = {
  name: string;
};

export type Country = {
  codes: { alpha_3: string };
  names: { common: string; official: string };
  flag: { url_png: string; description: string };
  region: string;
  population: number;
  capitals: Capital[];
};

export type PaginationMeta = {
  total: number;
  count: number;
  limit: number;
  offset: number;
  more: boolean;
};

export type CountryResponse = {
  data: {
    objects: Country[];
    meta: PaginationMeta;
  };
};
