import { Navigate, useParams } from "react-router-dom";
import PlaceholderPage from "@/pages/PlaceholderPage";
import IndustrySubsectionPage from "@/pages/IndustrySubsectionPage";
import { getSubsection } from "@/constants/industrySubsections";

// Dynamic leaf route: resolves an item by (groupSlug, itemSlug).
// If a rich, data-driven subsection page exists for this slug pair, render the
// reusable IndustrySubsectionPage template; otherwise fall back to the existing
// PlaceholderPage. Unknown paths redirect safely.
export default function TaxonomyLeaf({ nav }) {
  const { groupSlug, itemSlug } = useParams();
  const group = nav.groups.find((g) => g.slug === groupSlug);
  if (!group) return <Navigate to={nav.overview.path} replace />;
  const item = group.items.find((i) => i.slug === itemSlug);
  if (!item) return <Navigate to={`${nav.overview.path}/${group.slug}`} replace />;

  // Only Industries have rich subsection content for now (Technologies handled separately).
  const subsection = nav.section === "Industries" ? getSubsection(groupSlug, itemSlug) : null;
  if (subsection) return <IndustrySubsectionPage data={subsection} />;

  return <PlaceholderPage section={`${nav.section} · ${group.label}`} title={item.label} />;
}
