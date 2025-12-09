"use client";

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/use-auth';
import { SidebarProvider, Sidebar, SidebarInset, SidebarTrigger, SidebarHeader, SidebarContent, SidebarFooter } from '@/components/ui/sidebar';
import ChatList from '@/components/chat/chat-list';
import { Button } from '@/components/ui/button';
import { LogOut, User } from 'lucide-react';
import Logo from '@/components/logo';
import UserAvatar from '@/components/chat/user-avatar';
import { Skeleton } from '@/components/ui/skeleton';

export default function ChatLayout({ children }: { children: React.ReactNode }) {
  const { user, loading, logout } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);

  if (loading || !user) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <div className="flex items-center space-x-4">
          <Skeleton className="h-12 w-12 rounded-full" />
          <div className="space-y-2">
            <Skeleton className="h-4 w-[250px]" />
            <Skeleton className="h-4 w-[200px]" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <div className="flex items-center justify-between">
            <Logo />
            <SidebarTrigger />
          </div>
        </SidebarHeader>
        <SidebarContent>
          <ChatList />
        </SidebarContent>
        <SidebarFooter>
          <div className="flex items-center justify-between gap-2 p-2 border-t">
              <div className="flex items-center gap-2 overflow-hidden">
                <UserAvatar user={user} className="w-8 h-8"/>
                <span className="font-medium truncate">{user.name}</span>
              </div>
              <Button variant="ghost" size="icon" onClick={logout} aria-label="Log out">
                  <LogOut className="w-5 h-5"/>
              </Button>
          </div>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        {children}
      </SidebarInset>
    </SidebarProvider>
  );
}
