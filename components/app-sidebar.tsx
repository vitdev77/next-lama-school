'use client';

import * as React from 'react';
import {
  IconChartBar,
  IconCircleDotted,
  IconDashboard,
  IconFolder,
  IconInnerShadowTop,
  IconListDetails,
} from '@tabler/icons-react';

import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/ui/sidebar';
import Link from 'next/link';

const data = {
  user: {
    name: 'shadcn',
    email: 'm@example.com',
    avatar: '/avatars/shadcn.jpg',
  },
  navMain: [
    {
      title: 'Home',
      href: '/',
      icon: IconDashboard,
    },
    {
      title: 'Teachers',
      href: '/teacher',
      icon: IconListDetails,
    },
    {
      title: 'Students',
      href: '/student',
      icon: IconChartBar,
    },
    {
      title: 'Parents',
      href: '/parent',
      icon: IconFolder,
    },
    { title: 'Classes', href: '/classes', icon: IconCircleDotted },
    { title: 'Lessons', href: '/lessons', icon: IconCircleDotted },
    { title: 'Exams', href: '/exams', icon: IconCircleDotted },
    {
      title: 'Assignments',
      href: '/assignments',
      icon: IconCircleDotted,
    },
    { title: 'Attendance', href: '/attendance', icon: IconCircleDotted },
    { title: 'Events', href: '/events', icon: IconCircleDotted },
    { title: 'Messages', href: '/messages', icon: IconCircleDotted },
    {
      title: 'Annoucements',
      href: '/annoucements',
      icon: IconCircleDotted,
    },
  ],
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              className="data-[slot=sidebar-menu-button]:p-1.5!"
            >
              <Link href={'/'}>
                <IconInnerShadowTop className="size-5!" />
                <span className="text-base font-semibold">SchooLama</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
    </Sidebar>
  );
}
