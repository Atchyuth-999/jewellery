import { Link } from 'react-router-dom';
import { PageMeta } from '../../components/SEO/PageMeta';

export function PrivacyPolicyPage() {
  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 py-12 lg:py-16">
      <PageMeta
        title="Privacy Policy"
        description="Privacy policy template for Suvarna Atelier covering customer inquiry data, order reservations, and store locator usage."
      />

      <div className="border-b border-[#3B3028]/12 pb-6 mb-8">
        <span className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#8C6B3F]">
          Legal &amp; Governance
        </span>
        <h1 className="mt-1.5 text-[#3B3028]">Privacy Policy</h1>
        <p className="text-[13px] text-[#6E5D50] mt-2">
          Template Policy — Should be reviewed by qualified legal counsel with business-specific
          disclosures prior to commercial launch.
        </p>
      </div>

      <article className="bg-[#FFFFFF] border border-[#3B3028]/12 p-6 sm:p-10 space-y-6 text-[14.5px] text-[#3B3028]/90 leading-relaxed">
        <section className="space-y-2">
          <h3>1. Information We Collect</h3>
          <p>
            When you browse Suvarna Atelier, save items to your wishlist, submit a concierge inquiry,
            or record an order reservation, we may collect contact information you voluntarily
            provide such as your name, email address, phone number, delivery address, and sizing
            preferences.
          </p>
        </section>

        <section className="space-y-2">
          <h3>2. Local Browser Storage &amp; Session Preferences</h3>
          <p>
            This storefront uses browser localStorage to preserve your shopping bag, wishlist,
            recently viewed creations, and local account session between visits. No credit card or
            banking credentials are stored in browser storage.
          </p>
        </section>

        <section className="space-y-2">
          <h3>3. Interactive Maps &amp; Third-Party Services</h3>
          <p>
            Our Store Locator and Contact pages integrate Google Maps Platform features to display
            showroom locations and directions. Use of integrated map views is subject to the{' '}
            <a
              href="https://maps.google.com/help/terms_maps/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#8C6B3F] underline"
            >
              Google Maps End User Additional Terms of Service
            </a>{' '}
            and{' '}
            <a
              href="https://policies.google.com/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#8C6B3F] underline"
            >
              Google Privacy Policy
            </a>
            .
          </p>
        </section>

        <section className="space-y-2">
          <h3>4. Contact &amp; Data Requests</h3>
          <p>
            To update or remove your inquiry details, please reach our concierge desk via our{' '}
            <Link to="/contact" className="text-[#8C6B3F] underline">
              Contact page
            </Link>
            .
          </p>
        </section>
      </article>
    </main>
  );
}

export function TermsPage() {
  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 py-12 lg:py-16">
      <PageMeta
        title="Terms, Shipping & Return Policy"
        description="Terms and conditions, BIS hallmarking guarantees, insured shipping, and 15-day return policy template for Suvarna Atelier."
      />

      <div className="border-b border-[#3B3028]/12 pb-6 mb-8">
        <span className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#8C6B3F]">
          Legal &amp; Governance
        </span>
        <h1 className="mt-1.5 text-[#3B3028]">Terms, Shipping &amp; Returns</h1>
        <p className="text-[13px] text-[#6E5D50] mt-2">
          Template Policy — Should be reviewed by qualified legal counsel with final business entity
          registration and GST details before commercial publication.
        </p>
      </div>

      <article className="bg-[#FFFFFF] border border-[#3B3028]/12 p-6 sm:p-10 space-y-6 text-[14.5px] text-[#3B3028]/90 leading-relaxed">
        <section className="space-y-2">
          <h3>1. Pricing, Weight Variance &amp; Hallmarking</h3>
          <p>
            All listed prices are expressed in Indian Rupees (INR). Handcrafted 22K gold and uncut
            polki pieces may exhibit a minor handcrafted weight tolerance of ±0.25 grams; final
            invoiced value reflects actual assayed weight plus 3% applicable Jewellery GST.
          </p>
        </section>

        <section className="space-y-2">
          <h3>2. Insured Pan-India Delivery</h3>
          <p>
            Ready-to-ship creations are dispatched via insured armored courier within 2–3 business
            days of order confirmation. Made-to-order bridal sets and custom ring sizes require
            10–18 business days for workshop crafting and BIS/IGI certification.
          </p>
        </section>

        <section className="space-y-2">
          <h3>3. 15-Day Returns &amp; Lifetime Exchange</h3>
          <p>
            Unworn, ready-to-ship items with intact security tags and original laboratory
            certificates qualify for a 15-day return or exchange. Custom-engraved or bespoke sized
            orders qualify under our 100% prevailing gold-rate lifetime exchange program.
          </p>
        </section>

        <section className="space-y-2">
          <h3>4. Order Reservations &amp; Payments</h3>
          <p>
            Order reservations submitted through this interface hold stock priority pending
            boutique settlement or verified bank wire confirmation. Online card settlement requires
            active merchant payment gateway configuration.
          </p>
        </section>
      </article>
    </main>
  );
}
