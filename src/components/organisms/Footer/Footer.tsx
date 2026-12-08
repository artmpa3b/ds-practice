import type { ReactNode } from 'react';
import { Icon, type IconName } from '../../atoms/Icon';
import './Footer.css';

export interface FooterSocial {
  /** The network name. It names the icon link for screen readers. */
  label: string;
  href: string;
  icon: IconName;
}

export interface FooterProps {
  /** Up to four banner slots above the footer. */
  banners?: ReactNode[];
  /** For example "© 2012–2026 eStore". */
  copyright: ReactNode;
  /** A line under the copyright, for example "All rights reserved." */
  legal?: ReactNode;
  /** The delivery city. The button opens the city picker. */
  city?: { name: string; onChange: () => void };
  phone?: string;
  socials?: FooterSocial[];
  /** Longer text about the store, in one or two columns. */
  about?: ReactNode[];
  className?: string;
}

/** The frame at the bottom of every page: banners, store details, social links and text about the store. */
export function Footer({ banners = [], copyright, legal, city, phone, socials = [], about = [], className }: FooterProps) {
  return (
    <footer className={['ds-footer', className].filter(Boolean).join(' ')}>
      <div className="ds-footer__inner">
        {banners.length > 0 && (
          <div className="ds-footer__banners">
            {banners.map((banner, index) => (
              <div key={index} className="ds-footer__banner">
                {banner}
              </div>
            ))}
          </div>
        )}

        <div className="ds-footer__details">
          <div className="ds-footer__legal">
            <p className="ds-footer__copyright">{copyright}</p>
            {legal && <p className="ds-footer__note">{legal}</p>}
          </div>

          {(city || phone) && (
            <div className="ds-footer__contact">
              {city && (
                <p className="ds-footer__city">
                  Your city:{' '}
                  <button type="button" className="ds-footer__text-button" onClick={city.onChange}>
                    {city.name}
                    <Icon name="chevron-down" size="small" />
                  </button>
                </p>
              )}
              {phone && (
                <a href={`tel:${phone.replace(/[^\d+]/g, '')}`} className="ds-footer__phone">
                  {phone}
                </a>
              )}
            </div>
          )}

          {socials.length > 0 && (
            <div className="ds-footer__social">
              <p className="ds-footer__note">Follow us:</p>
              <ul className="ds-footer__social-list">
                {socials.map((social) => (
                  <li key={social.href}>
                    <a href={social.href} className="ds-footer__social-link" aria-label={social.label}>
                      <Icon name={social.icon} size="medium" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {about.length > 0 && (
          <div className="ds-footer__about">
            {about.map((column, index) => (
              <div key={index} className="ds-footer__about-column">
                {column}
              </div>
            ))}
          </div>
        )}
      </div>
    </footer>
  );
}
