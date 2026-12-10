"use client";

import { Tabs } from "@base-ui/react/tabs";

// Re-exported from a client file so server pages can pass server-rendered panels.
export const TabsRoot = Tabs.Root;
export const TabsList = Tabs.List;
export const TabsTab = Tabs.Tab;
export const TabsPanel = Tabs.Panel;
