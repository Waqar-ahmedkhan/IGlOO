const website = 'https://geekinate.com';
const linkedIn = 'https://www.linkedin.com/company/geekinate';
const twitter = 'https://x.com/geekinate';

export const geekinate = {
  colorLogo: '#c7ff73',
  colorProjectTitle: '#a7dd6c',
  colorProjectText: '#d8e0e9',
  manifesto: {
    title: 'Geekinate',
    text:
      'We build web apps and AI tools, create games and AR and VR experiences, ' +
      'and help businesses reach customers through search, ads and content.',
  },
  copyright: '© 2026 Geekinate',
  rights: 'hello@geekinate.com',
  cubes: [
    {
      title: 'Twinhub',
      hash: 'twinhub',
      label: 'Website + marketing',
      temp: 0,
      obj: 'cube3',
      accent: '#c7ff73',
      interior: {
        enabled: true,
        title: 'Project overview',
        content:
          'Geekinate built a website and custom CMS for Twinhub’s coworking spaces in Islamabad and Rawalpindi. ' +
          'The project also covers SEO, social content and paid campaigns to help prospective members find a workspace and make an enquiry.',
        socialTitle: 'Project links',
        social: [{ name: 'CASE STUDY', link: `${website}/work/twinhub` }],
        linkTitle: 'Visit',
        links: [{ name: 'Twinhub', link: 'https://twinhub.pk' }],
        objScale: 1.1,
      },
    },
    {
      title: 'VR Boxing',
      hash: 'vr-boxing',
      label: 'Game development',
      temp: -3,
      obj: 'cube1',
      accent: '#c4b3ff',
      interior: {
        enabled: true,
        title: 'Project overview',
        content:
          'Geekinate built a boxing game for standalone VR headsets. It reads the speed and angle of punches ' +
          'from motion controllers and casts the match to a TV so people in the room can watch.',
        socialTitle: 'Project links',
        social: [{ name: 'CASE STUDY', link: `${website}/work/vr-boxing` }],
        linkTitle: 'Visit',
        links: [{ name: 'Games & Interactive', link: `${website}/services/games` }],
        objScale: 1.2,
      },
    },
  ],
  links: [
    { title: 'Geekinate.com', url: website, glyph: 'G', scale: 1.25 },
    { title: 'LinkedIn', url: linkedIn, glyph: 'in', scale: 1.25 },
    { title: 'X / Twitter', url: twitter, glyph: 'X', scale: 1.25 },
  ],
};

export function makeParticleVolume(glyph, size) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const context = canvas.getContext('2d');
  context.font = `bold ${size * 0.85}px sans-serif`;
  context.textAlign = 'center';
  context.textBaseline = 'middle';
  context.fillText(glyph, size / 2, size / 2);

  const { data: pixels } = context.getImageData(0, 0, size, size);
  const layerSize = size ** 2;
  const mask = Array.from({ length: layerSize }, (_, index) => {
    const x = index % size;
    const y = Math.floor(index / size);
    return pixels[((size - 1 - y) * size + x) * 4 + 3] >= 128;
  });
  const boundaries = mask.flatMap((inside, index) => {
    const x = index % size;
    const y = Math.floor(index / size);
    const isEdge = inside && [-1, 1, -size, size].some((offset) => !mask[index + offset]);
    return isEdge ? [[x, y]] : [];
  });
  const planarDistances = mask.map((inside, index) => {
    const x = index % size;
    const y = Math.floor(index / size);
    const nearest = Math.min(...boundaries.map(([edgeX, edgeY]) => (x - edgeX) ** 2 + (y - edgeY) ** 2));
    const distance = Math.sqrt(nearest) / size;
    return inside ? -distance : distance;
  });

  const distanceAt = (x, y, z) => {
    const planar = planarDistances[y * size + x];
    const depth = Math.abs((z + 0.5) / size - 0.5) - 0.1;
    return Math.max(planar, depth);
  };
  const volume = new Uint8Array(size ** 3 * 4);

  // The particle shader reads an outward gradient in RGB and signed distance in alpha.
  for (let z = 0; z < size; z++) {
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const index = (z * layerSize + y * size + x) * 4;
        const dx = distanceAt(Math.min(x + 1, size - 1), y, z) - distanceAt(Math.max(x - 1, 0), y, z);
        const dy = distanceAt(x, Math.min(y + 1, size - 1), z) - distanceAt(x, Math.max(y - 1, 0), z);
        const dz = distanceAt(x, y, Math.min(z + 1, size - 1)) - distanceAt(x, y, Math.max(z - 1, 0));
        const length = Math.hypot(dx, dy, dz) || 1;
        volume[index] = Math.round(127.5 * (1 + dx / length));
        volume[index + 1] = Math.round(127.5 * (1 + dy / length));
        volume[index + 2] = Math.round(127.5 * (1 + dz / length));
        volume[index + 3] = Math.round(127.5 + distanceAt(x, y, z) * 63.75);
      }
    }
  }

  return volume;
}
