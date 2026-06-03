"use client";
import { useQuery } from "@tanstack/react-query";

export type ResourceMetric = { label: string; value: number; pct: number };

export type CloudProvider = {
  id: "aws" | "azure" | "gcp" | "onprem";
  name: string;
  shortName: string;
  color: string;
  position: "tl" | "tr" | "bl" | "br";
  metrics: ResourceMetric[];
  totalSpend: number;
  savings: number;
  pods: number;
  efficiency: number;
  status: "healthy" | "warning" | "critical";
};

async function fetchCloudData(): Promise<CloudProvider[]> {
  const res = await fetch("https://dummyjson.com/products?limit=24&select=id,price,stock,rating");
  if (!res.ok) throw new Error("API error");
  const json = await res.json();
  const p: {price:number;stock:number;rating:number}[] = json.products;

  const defs: Omit<CloudProvider,"metrics"|"totalSpend"|"savings"|"pods"|"efficiency"|"status">[] = [
    { id:"aws",    name:"Amazon Web Services", shortName:"AWS",     color:"#ff9900", position:"tl" },
    { id:"azure",  name:"Microsoft Azure",     shortName:"Azure",   color:"#4d9fff", position:"tr" },
    { id:"gcp",    name:"Google Cloud",        shortName:"GCP",     color:"#34a853", position:"bl" },
    { id:"onprem", name:"On-Premise",          shortName:"On-Prem", color:"#a855f7", position:"br" },
  ];

  const labels = ["CPU","GPU","RAM","PV","Network","Cloud"];
  const statuses: CloudProvider["status"][] = ["healthy","warning","healthy","critical"];

  return defs.map((def, pi) => {
    const chunk = p.slice(pi*6, pi*6+6);
    const raw = chunk.map((x,li) => ({ label: labels[li], raw: Math.round(x.price*(1+pi*0.35)) }));
    const max = Math.max(...raw.map(r=>r.raw));
    const metrics: ResourceMetric[] = raw.map(r => ({ label:r.label, value:r.raw, pct: Math.round((r.raw/max)*100) }));
    const totalSpend = metrics.reduce((s,m)=>s+m.value,0);
    const savings = Math.round(totalSpend*(0.07+pi*0.05));
    const pods = chunk.reduce((s,x)=>s+Math.ceil(x.stock/15),0);
    const efficiency = Math.round(chunk.reduce((s,x)=>s+x.rating,0)/chunk.length*20);
    return { ...def, metrics, totalSpend, savings, pods, efficiency, status: statuses[pi] };
  });
}

export function useCloudData() {
  return useQuery({
    queryKey: ["cloud-v2"],
    queryFn: fetchCloudData,
    staleTime: 1000*60*5,
    gcTime: 1000*60*30,
    retry: 2,
  });
}
