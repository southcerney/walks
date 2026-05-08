export interface Walk {
  name: string;
  slug: string;
  description: string;
  gpxFile: string;
  externalPageUrl: string;
}

const base = "https://www.southcerney.org.uk/village-links/village-walks";

export const walks: Walk[] = [
  {
    name: "South Cerney Wildlife",
    slug: "wildlife",
    description:
      "A gentle circular route to spot local wildlife and enjoy the village's natural spaces.",
    gpxFile: "south_cerney_wildlife.gpx",
    externalPageUrl: `${base}#h.inrbh7blpfpc`
  },
  {
    name: "Cerney Village Boundaries",
    slug: "boundaries",
    description:
      "Follow the edges of the village and discover how South Cerney has grown over time.",
    gpxFile: "south_cerney_boundaries.gpx",
    externalPageUrl: `${base}#h.xbchc1yxnmgu`
  },
  {
    name: "South Cerney Playgrounds",
    slug: "playgrounds",
    description:
      "A family-friendly route linking key playgrounds and open spaces around the village.",
    gpxFile: "south_cerney_playgrounds.gpx",
    externalPageUrl: `${base}#h.et7mb4bq723a`
  },
  {
    name: "South Cerney East",
    slug: "east",
    description:
      "Explore the eastern side of South Cerney with landmarks, paths, and village history.",
    gpxFile: "south_cerney_east.gpx",
    externalPageUrl: `${base}#h.irulpk5lkmk7`
  },
  {
    name: "South Cerney West",
    slug: "west",
    description:
      "A circular walk through the western village area with a mix of streets and open views.",
    gpxFile: "south_cerney_west.gpx",
    externalPageUrl: `${base}#h.ackunozd08f4`
  }
];
