// src/types/Organization.ts
export interface KrOrg {
  kodp: number;
  sname: string;
  name: string;
  parent_kodp: number | null;
  type: number | null;
}