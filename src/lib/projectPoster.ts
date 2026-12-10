// Per-project crop for posters shown in 16:10 boxes on the projects page.
export function getProjectPosterStyle(slug: string): string | undefined {
  if (slug === 'portfolio-website-v1') {
    return 'object-position: 20% center;';
  }
  if (slug === 'path-layer') {
    return 'object-position: left top; transform: scale(1.25); transform-origin: top left;';
  }
  return undefined;
}

// "GitHub Repo" -> "GitHub repo", "Live Site" -> "Live site". The first word keeps its case.
export function sentenceCaseLabel(label: string): string {
  const [first, ...rest] = label.split(' ');
  return [first, ...rest.map((word) => word.toLowerCase())].join(' ');
}

// Short label for card links: "GitHub Repo" -> "GitHub".
export function shortLinkLabel(label: string): string {
  return sentenceCaseLabel(label).replace(/\s+repo$/i, '');
}
