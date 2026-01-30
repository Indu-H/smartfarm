'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import {
  LayoutDashboard,
  Sprout,
  Bot,
  Scan,
  Users,
  CloudSun,
  BookOpen,
  Leaf,
  ShoppingBasket,
  ShoppingCart,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  {
    href: '/',
    icon: LayoutDashboard,
    label: 'Dashboard',
  },
  {
    href: '/crop-recommendations',
    icon: Sprout,
    label: 'Crop Recommendations',
  },
  {
    href: '/farm-assistant',
    icon: Bot,
    label: 'AI Farm Assistant',
  },
  {
    href: '/field-analysis',
    icon: Scan,
    label: 'Field Analysis',
  },
   {
    href: '/market-intelligence',
    icon: ShoppingBasket,
    label: 'Market Intelligence',
  },
  {
    href: '/farming-supplies',
    icon: ShoppingCart,
    label: 'Farming Supplies',
  },
  {
    href: '/community-hub',
    icon: Users,
    label: 'Community Hub',
  },
  {
    href: '/weather-intelligence',
    icon: CloudSun,
    label: 'Weather Intelligence',
  },
  {
    href: '/farming-guides',
    icon: BookOpen,
    label: 'Farming Guides',
  },
];

export function MainNav() {
  const pathname = usePathname();

  return (
    <>
      <SidebarHeader>
        <div className="flex items-center gap-2 p-2">
          <Leaf className="w-8 h-8 text-primary" />
          <h2 className={cn("font-headline text-2xl tracking-wide",
            "group-data-[collapsible=icon]:hidden")}>
            CropWise AI
          </h2>
        </div>
      </SidebarHeader>
      <SidebarMenu className="p-2">
        {navItems.map((item) => (
          <SidebarMenuItem key={item.href}>
            <SidebarMenuButton
              asChild
              isActive={pathname === item.href}
              tooltip={{ children: item.label }}
            >
              <Link href={item.href}>
                <item.icon />
                <span>{item.label}</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </>
  );
}
