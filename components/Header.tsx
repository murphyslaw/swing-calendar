import { IconLogo } from "@components/icons/IconLogo.tsx";
import { config } from "@utils/config.ts";

export function Header() {
  return (
    <div class="navbar bg-base-100 shadow-sm">
      <div class="flex-none">
        <IconLogo class="h-10" />
      </div>

      <div class="flex-none">
        <a class="btn btn-ghost text-xl" href="/">{config.title}</a>
      </div>
    </div>
  );
}
