import { Navigate, useParams } from "react-router-dom";
import PlaceholderPage from "@/pages/PlaceholderPage";

// Reusable dynamic route: resolves a leaf item from the taxonomy data and
// renders it via the existing PlaceholderPage template. Unknown slugs redirect
// to the overview so we never dead-end a URL.
export default function TaxonomyLeaf({ nav }) {
  const { slug } = useParams();
  const item = nav.groups.flatMap((g) => g.items).find((i) => i.slug === slug);
  if (!item) return <Navigate to={nav.overview.path} replace />;
  return <PlaceholderPage section={nav.section} title={item.label} />;
}
