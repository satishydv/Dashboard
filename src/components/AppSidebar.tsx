import {
  LayoutDashboard,
  FileText,
  Tag,
  Users,
  Receipt,
  File,
  Settings,
  MessageSquare,
  HelpCircle,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarSeparator,
} from "./ui/sidebar";
import Link from "next/link";
import Image from "next/image";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "./ui/collapsible";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";

const menuItems = [
  {
    title: "Dashboard",
    url: "/",
    icon: LayoutDashboard,
    active: false,
  },
  {
    title: "Report",
    url: "/",
    icon: FileText,
    active: true,
  },
  {
    title: "Products",
    url: "#",
    icon: Tag,
    active: false,
  },
  {
    title: "Consumer",
    url: "#",
    icon: Users,
    active: false,
  },
];

const financialItems = [
  {
    title: "Transactions",
    url: "#",
    icon: Receipt,
  },
  {
    title: "Invoices",
    url: "#",
    icon: File,
  },
];

const toolsItems = [
  {
    title: "Settings",
    url: "#",
    icon: Settings,
  },
  {
    title: "Feedback",
    url: "#",
    icon: MessageSquare,
  },
  {
    title: "Help",
    url: "#",
    icon: HelpCircle,
  },
];

const AppSidebar = () => {
  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="py-4">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild>
              <Link href="/" className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-bold">
                  C
                </div>
                <span>DealDeck</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarSeparator />
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>MENU</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild isActive={item.active}>
                    <Link href={item.url}>
                      <item.icon />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarGroupLabel>FINANCIAL</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {financialItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <Link href={item.url}>
                      <item.icon />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarGroupLabel>TOOLS</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {toolsItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <Link href={item.url}>
                      <item.icon />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <Card className="bg-primary text-primary-foreground border-none">
          <CardContent className="p-4">
            <h3 className="font-semibold mb-1">Upgrade Pro</h3>
            <p className="text-xs text-primary-foreground/80 mb-3">
              Discover the benefits of an upgraded account
            </p>
            <Button className="w-full bg-primary-foreground text-primary hover:bg-primary-foreground/90">
              Upgrade $30
            </Button>
          </CardContent>
        </Card>
      </SidebarFooter>
    </Sidebar>
  );
};

export default AppSidebar;

