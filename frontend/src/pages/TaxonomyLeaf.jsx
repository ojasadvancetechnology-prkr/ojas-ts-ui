import { Navigate, useParams } from "react-router-dom";
import PlaceholderPage from "@/pages/PlaceholderPage";

// Dynamic leaf route: resolves an item by (groupSlug, itemSlug) and renders
// via the existing PlaceholderPage template. Unknown paths redirect safely.
export default function TaxonomyLeaf({ nav }) {
  const { groupSlug, itemSlug } = useParams();
  const group = nav.groups.find((g) => g.slug === groupSlug);
  if (!group) return <Navigate to={nav.overview.path} replace />;
  const item = group.items.find((i) => i.slug === itemSlug);
  if (!item) return <Navigate to={`${nav.overview.path}/${group.slug}`} replace />;
  return <PlaceholderPage section={`${nav.section} · ${group.label}`} title={item.label} />;
}
