export type Id = string;

export interface Owner {
  id: Id;
  name: string;
  address?: string | null;
  photo?: string | null;
  birthday: string; // ISO
}

export interface CreateOwner {
  name: string;
  address?: string | null;
  photo?: string | null;
  birthday: string;
}

export interface PropertyImage { file: string; enabled: boolean }
export interface PropertyTrace { dateSale: string; name: string; value: number; tax: number }

export interface Property {
  id: Id;
  name: string;
  address: string;
  price: number;
  codeInternal?: string | null;
  year?: number | null;
  ownerId: Id;
  mainImage?: string | null;
  images: PropertyImage[];
  traces: PropertyTrace[];
}

export interface CreateProperty {
  name: string; address: string; price: number;
  codeInternal?: string | null; year?: number | null;
  ownerId: Id; mainImage?: string | null;
  images?: PropertyImage[]; traces?: PropertyTrace[];
}
