import { Navigate, useParams } from "react-router-dom";
import PlaceholderPage from "@/pages/PlaceholderPage";
import IndustrySubsectionPage from "@/pages/IndustrySubsectionPage";
import TechnologyDetail from "@/pages/TechnologyDetail";
import { getSubsection } from "@/constants/industrySubsections";
import { getTechnology } from "@/data/technologies";

// Dynamic leaf route: resolves an item by (groupSlug, itemSlug).
// - Industries: render the rich, data-driven IndustrySubsectionPage when a
//   subsection dataset exists for the slug pair.
// - Technologies: render the data-driven TechnologyDetail when the item's slug
//   exists in TECHNOLOGY_DETAILS. This keeps technology detail pages nested
//   under their group, e.g. /technologies/embodied-physical-ai-robotics/embodied-ai.
// Otherwise fall back to the existing PlaceholderPage. Unknown paths redirect.
export default function TaxonomyLeaf({ nav }) {
  const { groupSlug, itemSlug } = useParams();
  const group = nav.groups.find((g) => g.slug === groupSlug);
  if (!group) return <Navigate to={nav.overview.path} replace />;
  const item = group.items.find((i) => i.slug === itemSlug);
  if (!item) return <Navigate to={`${nav.overview.path}/${group.slug}`} replace />;

  if (nav.section === "Industries") {
    const subsection = getSubsection(groupSlug, itemSlug);
    if (subsection) return <IndustrySubsectionPage data={subsection} />;
  }

  if (nav.section === "Technologies") {
    const technology = getTechnology(itemSlug);
    if (technology) return <TechnologyDetail slug={itemSlug} />;
  }

  return <PlaceholderPage section={`${nav.section} · ${group.label}`} title={item.label} />;
}
