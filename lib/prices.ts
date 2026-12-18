import { services } from "./content";

// Prices are integer US cents per unit. Null means an estimate is required.
export interface PriceItem {
  id: string;
  name: string;
  description: string;
  unit: string;
  priceCents: number | null;
}

export interface PriceGroup {
  slug: string;
  title: string;
  items: PriceItem[];
}

const catalog: Omit<PriceGroup, "title">[] = [
  { slug: "interior-repairs", items: [
    { id: "drywall", name: "Drywall patch", description: "Fill small holes and dents, smooth the patch and prepare it for primer.", unit: "patch", priceCents: null },
    { id: "paint", name: "Paint touch-up", description: "Prepare a scuffed area and touch up the wall or trim with matching paint.", unit: "area", priceCents: null },
    { id: "trim", name: "Baseboard repair", description: "Reattach loose molding and fill small gaps at the joints.", unit: "linear ft", priceCents: null },
    { id: "mounting", name: "Wall mounting", description: "Position, level and secure a shelf, mirror or curtain rod.", unit: "item", priceCents: null },
  ] },
  { slug: "exterior-maintenance", items: [
    { id: "gutters", name: "Gutter cleaning", description: "Remove leaves and debris and check the flow to the downspouts.", unit: "linear ft", priceCents: null },
    { id: "downspout", name: "Downspout adjustment", description: "Check loose joints and reposition the downspout extension.", unit: "downspout", priceCents: null },
    { id: "exterior-trim", name: "Exterior trim repair", description: "Secure loose trim or replace a small damaged section.", unit: "section", priceCents: null },
    { id: "exterior-paint", name: "Exterior painting", description: "Prepare and repaint a small area of peeling exterior paint.", unit: "area", priceCents: null },
  ] },
  { slug: "windows-doors", items: [
    { id: "door", name: "Door adjustment", description: "Check clearances and adjust hinges so the door swings freely.", unit: "door", priceCents: null },
    { id: "latch", name: "Latch alignment", description: "Align the latch with the strike plate and test the closure.", unit: "latch", priceCents: null },
    { id: "hardware", name: "Hardware replacement", description: "Remove worn handles or hinges and fit matching replacements.", unit: "set", priceCents: null },
    { id: "seal", name: "Draft sealing", description: "Replace worn weatherstripping or caulk around a window or door.", unit: "opening", priceCents: null },
  ] },
  { slug: "electrical", items: [
    { id: "cover", name: "Wall plate replacement", description: "Replace a cracked or missing cover on an existing outlet or switch.", unit: "plate", priceCents: null },
    { id: "fixture", name: "Light fixture assessment", description: "Review the existing mount, ceiling height and proposed fixture.", unit: "fixture", priceCents: null },
    { id: "outlet", name: "Switch or outlet assessment", description: "Review the requested change and identify work requiring an electrician.", unit: "location", priceCents: null },
  ] },
  { slug: "plumbing", items: [
    { id: "faucet", name: "Faucet or showerhead", description: "Replace the existing fixture and check the connections for leaks.", unit: "fixture", priceCents: null },
    { id: "leak", name: "Under-sink leak check", description: "Locate the source of dripping around the drain or supply connections.", unit: "sink", priceCents: null },
    { id: "toilet", name: "Running toilet repair", description: "Replace a worn flapper or fill valve and test the flush.", unit: "toilet", priceCents: null },
    { id: "handle", name: "Faucet handle repair", description: "Tighten a loose handle or replace worn mounting hardware.", unit: "handle", priceCents: null },
  ] },
  { slug: "landscaping", items: [
    { id: "cleanup", name: "Yard cleanup", description: "Gather leaves and small fallen branches from the lawn and beds.", unit: "visit", priceCents: null },
    { id: "shrubs", name: "Shrub trimming", description: "Shape shrubs and clear overgrowth along walkways and entrances.", unit: "shrub", priceCents: null },
    { id: "edging", name: "Bed edging", description: "Define the border between lawn, flower beds and garden paths.", unit: "linear ft", priceCents: null },
    { id: "mulch", name: "Mulch spreading", description: "Spread an even layer of mulch around established plants.", unit: "sq ft", priceCents: null },
  ] },
];

// Replace the local data source here when the pricing endpoint is available.
export async function getPrices(): Promise<PriceGroup[]> {
  return catalog.map(group => ({
    ...group,
    title: services.find(service => service.slug === group.slug)?.title ?? group.slug,
  }));
}
