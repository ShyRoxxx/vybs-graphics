import { BriefcaseIcon } from "@phosphor-icons/react/dist/ssr/Briefcase";
import { ChartBarIcon } from "@phosphor-icons/react/dist/ssr/ChartBar";
import { ChecksIcon } from "@phosphor-icons/react/dist/ssr/Checks";
import { TrayIcon } from "@phosphor-icons/react/dist/ssr/Tray";
import { UsersIcon } from "@phosphor-icons/react/dist/ssr/Users";

const items = [
  { label: "Anfragen", Icon: TrayIcon },
  { label: "Kunden", Icon: UsersIcon },
  { label: "Angebote", Icon: BriefcaseIcon },
  { label: "Aufgaben", Icon: ChecksIcon },
  { label: "Auswertung", Icon: ChartBarIcon },
] as const;

/** Leiste am Rand des Programmfensters, nur Bild. */
export function AppSide({ active }: { active: (typeof items)[number]["label"] }) {
  return (
    <div className="st-app-side" aria-hidden="true">
      <b>PRESENCEO</b>
      {items.map(({ label, Icon }) => (
        <span key={label} data-on={label === active}>
          <Icon size={18} weight="bold" /> {label}
        </span>
      ))}
    </div>
  );
}
