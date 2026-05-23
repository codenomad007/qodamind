import { CONTACT_EMAILS } from "@/lib/site-contact";

type Props = {
  className?: string;
  /** Visually separate items (default true) */
  stacked?: boolean;
};

/** Both public contact emails — use on /contact only (not hero carousel). */
export function ContactEmailList({ className = "", stacked = true }: Props) {
  return (
    <ul
      className={`${stacked ? "space-y-2" : "flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:gap-x-6"} ${className}`}
    >
      {CONTACT_EMAILS.map((email) => (
        <li key={email}>
          <a href={`mailto:${email}`} className="font-medium text-zentise-red hover:underline">
            {email}
          </a>
        </li>
      ))}
    </ul>
  );
}
