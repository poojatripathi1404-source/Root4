import { MouseEvent } from 'react';
import { PageId } from '../data/cafeData';
import { getBreadcrumbTrail, PATH_TO_PAGE, RoutePageId } from '../seo/seoConfig';

interface BreadcrumbsProps {
  pageId: RoutePageId;
  onNavigate: (page: PageId) => void;
}

export function Breadcrumbs({ pageId, onNavigate }: BreadcrumbsProps) {
  if (pageId === 'home' || pageId === 'not-found') return null;

  const trail = getBreadcrumbTrail(pageId);

  const handleClick = (e: MouseEvent<HTMLAnchorElement>, path: string) => {
    const target = PATH_TO_PAGE[path];
    if (target) {
      e.preventDefault();
      onNavigate(target);
    }
  };

  return (
    <nav
      aria-label="Breadcrumb"
      className="max-w-6xl mx-auto w-full px-gutter-md lg:px-gutter-xl pt-gutter-lg -mb-gutter-lg"
    >
      <ol className="flex flex-wrap items-center gap-gutter-xs font-label text-label-sm text-on-surface-variant">
        {trail.map((crumb, index) => {
          const isLast = index === trail.length - 1;
          return (
            <li key={crumb.path} className="inline-flex items-center gap-gutter-xs">
              {index > 0 && (
                <span aria-hidden="true" className="text-outline">
                  /
                </span>
              )}
              {isLast ? (
                <span aria-current="page" className="text-primary">
                  {crumb.name}
                </span>
              ) : (
                <a
                  href={crumb.path}
                  onClick={(e) => handleClick(e, crumb.path)}
                  className="hover:text-primary underline decoration-dashed underline-offset-4 transition-colors"
                >
                  {crumb.name}
                </a>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
