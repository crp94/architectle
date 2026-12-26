import { describe, it, expect, afterEach } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { ImageGallery } from '@/components/archive/ImageGallery';

const image = (photographer: string) => ({
  photographer, license: 'CC BY 4.0' as const, sourceUrl: 'https://commons.wikimedia.org/wiki/File:X.jpg', width: 1600, height: 1200,
});
const images = [{ image: image('Ana'), src: '/a-2.avif' }, { image: image('Luca'), src: '/a-3.avif' }];

describe('ImageGallery', () => {
  afterEach(cleanup);

  it('renders nothing without images', () => {
    const { container } = render(<ImageGallery buildingName="Hall" images={[]} locale="en" />);
    expect(container.innerHTML).toBe('');
  });

  it('gives each photo its own file, alt text and credit', () => {
    render(<ImageGallery buildingName="Hall" images={images} locale="en" />);
    const [a, b] = [0, 1].map((i) => screen.getByTestId(`image-gallery-photo-${i}`));
    expect(a.getAttribute('src')).toBe('/a-2.avif');
    expect(a.getAttribute('alt')).not.toBe(b.getAttribute('alt'));
    expect(screen.getAllByTestId('archive-provenance').map((c) => /Ana|Luca/.exec(c.textContent!)?.[0])).toEqual(['Ana', 'Luca']);
  });
});
