import React from 'react';

import { describe, expect, it } from '@jest/globals';
import { render } from '@testing-library/react';

import { Heading, HeadingPropsSchema, getFontSize } from '.';

describe('Heading', () => {
  it('renders with default values', () => {
    expect(render(<Heading />).asFragment()).toMatchSnapshot();
  });

  it('renders with style', () => {
    const style = {
      backgroundColor: '#444333',
      color: '#101010',
      fontFamily: 'HEAVY_SANS' as const,
      fontWeight: 'normal' as const,
      padding: {
        top: 15,
        bottom: 10,
        left: 24,
        right: 8,
      },
      textAlign: 'center' as const,
    };
    const props = {
      text: 'Hello world!',
      level: 'h1' as const,
    };
    expect(render(<Heading style={style} props={props} />).asFragment()).toMatchSnapshot();
  });

  it('uses a custom fontSize over the level default', () => {
    const { container } = render(
      <Heading props={{ text: 'Custom size', level: 'h2' }} style={{ fontSize: 40 }} />
    );
    expect((container.firstChild as HTMLElement).style.fontSize).toBe('40px');
  });

  it('uses level default font size for h1', () => {
    const { container } = render(<Heading props={{ text: 'h1', level: 'h1' }} />);
    expect((container.firstChild as HTMLElement).style.fontSize).toBe('32px');
  });

  it('uses level default font size for h2', () => {
    const { container } = render(<Heading props={{ text: 'h2', level: 'h2' }} />);
    expect((container.firstChild as HTMLElement).style.fontSize).toBe('24px');
  });

  it('uses level default font size for h3', () => {
    const { container } = render(<Heading props={{ text: 'h3', level: 'h3' }} />);
    expect((container.firstChild as HTMLElement).style.fontSize).toBe('20px');
  });
});

describe('getFontSize', () => {
  it('returns 32 for h1', () => {
    expect(getFontSize('h1')).toBe(32);
  });

  it('returns 24 for h2', () => {
    expect(getFontSize('h2')).toBe(24);
  });

  it('returns 20 for h3', () => {
    expect(getFontSize('h3')).toBe(20);
  });
});

describe('HeadingPropsSchema', () => {
  it('accepts an optional fontSize', () => {
    const result = HeadingPropsSchema.safeParse({
      props: { text: 'Hello', level: 'h2' },
      style: { fontSize: 28 },
    });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.style?.fontSize).toBe(28);
    }
  });

  it('rejects a negative fontSize', () => {
    const result = HeadingPropsSchema.safeParse({
      style: { fontSize: -1 },
    });
    expect(result.success).toBe(false);
  });
});
