import type { Metadata } from "next";
import Link from "next/link";
import { SitePage } from "@/components/site/blocks";
import { CONTACT } from "@/components/site/content";

// Public account-deletion page (Google Play requires a web link to request deletion).
export const metadata: Metadata = { title: "Delete your account" };

export default function DeleteAccountPage() {
  return (
    <SitePage>
      <div className="mx-auto max-w-3xl px-5 py-14">
        <h1 className="text-3xl md:text-4xl font-semibold text-ink">Delete your Wymlink account</h1>
        <p className="mt-4 text-ink-soft">You can delete your Wymlink account at any time. Deleting is permanent.</p>

        <div className="mt-8 space-y-6">
          <section className="bg-white border border-line rounded-xl p-6">
            <h2 className="text-xl font-semibold text-ink mb-3">How to delete it</h2>
            <ul className="list-disc pl-5 space-y-2 text-ink-soft">
              <li>
                <span className="text-ink">In the app:</span> open the Me tab, tap Delete account and enter your password.
              </li>
              <li>
                <span className="text-ink">On the website:</span>{" "}
                <Link href="/auth/login" className="text-brand-700 underline">
                  sign in
                </Link>
                , open Profile, choose Delete my account and enter your password.
              </li>
              <li>
                <span className="text-ink">If you can&apos;t sign in:</span> email{" "}
                <a href={`mailto:${CONTACT.email}?subject=Delete%20my%20Wymlink%20account`} className="text-brand-700 underline">
                  {CONTACT.email}
                </a>{" "}
                from the email address on your account, or call {CONTACT.phone}. We confirm it&apos;s you, then delete the account within 7 days.
              </li>
            </ul>
            <p className="mt-4 text-ink-soft">If there is money in your account, send it to your bank account first.</p>
          </section>

          <section className="bg-white border border-line rounded-xl p-6">
            <h2 className="text-xl font-semibold text-ink mb-3">What is deleted</h2>
            <p className="text-ink-soft">
              Your name, email address, phone number, password, transaction PIN, app passcode and saved bank recipients. You are signed out on every device and
              the account can&apos;t be used again.
            </p>
          </section>

          <section className="bg-white border border-line rounded-xl p-6">
            <h2 className="text-xl font-semibold text-ink mb-3">What is kept, and why</h2>
            <p className="text-ink-soft">
              Records of past transactions and identity checks (BVN/NIN) are kept for as long as Nigerian financial regulations require, usually at least 5 years.
              They are no longer linked to your name or contact details and are not used for anything else.
            </p>
          </section>
        </div>
      </div>
    </SitePage>
  );
}
