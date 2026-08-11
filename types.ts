export type Profile = {
  id: string;
  company_id: string;
  full_name: string;
  role: "admin" | "owner" | "quality" | "supervisor" | "operator";
};

export type Machine = { id: string; name: string; code: string };
export type Operator = { id: string; name: string; employee_code: string | null };
export type Part = {
  id: string;
  name: string;
  part_no: string;
  material_cost: number;
  process_cost: number;
};
export type Reason = { id: string; name: string; category: string | null };
