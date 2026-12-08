// Libs
import { Check, Monitor, MoonStar, Sun } from 'lucide-react';

// Components
import { Button } from '@/components/ui/button';
import { useTheme } from '@/themes/ThemeProvider';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

// Others
import { cn } from '@/libs/utils';

type Theme = 'light' | 'dark' | 'system';

const options: { value: Theme; label: string; icon: typeof Sun }[] = [
  { value: 'light', label: 'Sáng', icon: Sun },
  { value: 'dark', label: 'Tối', icon: MoonStar },
  { value: 'system', label: 'Hệ thống', icon: Monitor },
];

export function ModeToggle() {
  const { theme, setTheme } = useTheme();

  // const toggleTheme = () => {
  //   const isDark = document.documentElement.classList.contains('dark');
  //   setTheme(isDark ? 'light' : 'dark');
  // };

  return (
    // <Button
    //   variant="outline"
    //   size="icon"
    //   className="transition-all duration-300 hover:scale-105 active:scale-95 "
    //   onClick={toggleTheme}
    // >
    //   <Sun className="size-4 scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90 text-amber-500" />
    //   <MoonStar className="absolute size-4 scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
    //   <span className="sr-only">Toggle theme</span>
    // </Button>

    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="icon" aria-label="Đổi giao diện">
          <Sun className="h-[1.2rem] w-[1.2rem] scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
          <MoonStar className="absolute h-[1.2rem] w-[1.2rem] scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" sideOffset={8} className={cn('w-40 dark:bg-[#171717]')}>
        {options.map(({ value, label, icon: Icon }) => (
          <DropdownMenuItem key={value} onClick={() => setTheme(value)} className="gap-2">
            <Icon className="h-4 w-4" />
            {label}
            {theme === value && <Check className="ml-auto h-4 w-4" />}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
