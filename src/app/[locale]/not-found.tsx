import Link from 'next/link';
import { Pixelify_Sans } from 'next/font/google';
import { getTranslations } from 'next-intl/server';

const pixelify = Pixelify_Sans({
  subsets: ['latin'],
  weight: ['400', '700'],
  display: 'swap',
});

export default async function NotFound() {
  const t = await getTranslations('not_found');

  return (
    <div
      style={{
        minHeight: '100dvh',
        backgroundColor: '#FAFAF7',
        color: '#1A1A18',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '2.5rem', maxWidth: '640px', width: '100%' }}>

        {/* Vertical label */}
        <span
          style={{
            writingMode: 'vertical-rl',
            fontSize: '11px',
            letterSpacing: '0.3em',
            color: '#1A1A18',
            opacity: 0.2,
            userSelect: 'none',
            fontFamily: 'serif',
            flexShrink: 0,
          }}
          aria-hidden="true"
        >
          迷失於此
        </span>

        {/* Content */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>

          {/* 404 number */}
          <div>
            <p
              className={pixelify.className}
              style={{
                fontSize: 'clamp(5rem, 18vw, 9rem)',
                lineHeight: 1,
                color: '#1A1A18',
                opacity: 0.08,
                margin: 0,
                userSelect: 'none',
              }}
              aria-hidden="true"
            >
              404
            </p>
            <p
              className={pixelify.className}
              style={{
                fontSize: 'clamp(0.55rem, 1.5vw, 0.75rem)',
                letterSpacing: '0.2em',
                lineHeight: 2,
                margin: '1rem 0 0',
                color: '#1A1A18',
              }}
            >
              {t('label')}
            </p>
          </div>

          {/* Divider */}
          <div style={{ width: 48, height: 1, backgroundColor: '#D4CFC6' }} />

          {/* Description */}
          <p
            style={{
              fontFamily: 'sans-serif',
              fontSize: '0.875rem',
              color: '#5C5850',
              lineHeight: 1.7,
              maxWidth: '40ch',
              margin: 0,
            }}
          >
            {t('description')}
          </p>

          {/* Return home button */}
          <Link
            href="/"
            className={pixelify.className}
            style={{
              fontSize: '0.6rem',
              letterSpacing: '0.15em',
              padding: '1rem 1.5rem',
              border: '1px solid #1A1A18',
              color: '#1A1A18',
              textDecoration: 'none',
              display: 'inline-block',
              alignSelf: 'flex-start',
            }}
          >
            {t('return_home')}
          </Link>
        </div>
      </div>
    </div>
  );
}
