import { getStackLogo } from "@/constants/tech-stack";
import { CodeXml } from "lucide-react";
import Image from "next/image";

function TechStackLabel({ name }: { name: string }) {
  const logo = getStackLogo(name);

  return (
    <span className="min-w-0 flex flex-col sm:flex-row items-start sm:items-center gap-2">
      <span className="size-8 shrink-0">
        {logo ? (
          <Image src={logo.src} alt="" width={32} height={32} />
        ) : (
          <CodeXml size={32} className="text-muted-foreground" />
        )}
      </span>
      <span className="min-w-0">{name}</span>
    </span>
  );
}

export function TechStack({ items }: { items: readonly string[] }) {
  return (
    <ul className="grid grid-cols-2 gap-4">
      {items.map((name) => (
        <li key={name} className="p-4 bg-secondary rounded">
          <TechStackLabel name={name} />
        </li>
      ))}
    </ul>
  );
}
