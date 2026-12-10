import * as React from 'react';
import {
  BedDouble,
  Building,
  FileText,
  FileX,
  GalleryVerticalEnd,
  MessageCircleMore,
  Users,
  FilePenLine,
  ReceiptText,
  HardHat,
  LayoutDashboard,
} from 'lucide-react';

// import { NavMain } from '@/components/sidebar/nav-main';
import { NavUser } from '@/components/sidebar/nav-user';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  useSidebar,
} from '@/components/ui/sidebar';
import { NavMainButton } from './nav-main-button';
import { PATHS } from '@/utils/constants/paths';
import { useAppSelector } from '@/store/hooks';
import { CustomLink } from '@/components/common/CustomLink';
import { cn } from '@/libs/utils';

// This is sample data.
const data = {
  user: {
    name: 'Quaan',
    email: 'm@example.com',
    avatar: '/avatars/shadcn.jpg',
  },
  // Nhóm 1: Tổng quan
  navOverviewGroupName: 'Tổng quan',
  navOverview: [
    {
      title: 'Trang chủ',
      url: PATHS.PAGE.DASHBOARD,
      icon: LayoutDashboard,
    },
  ],
  // Nhóm 2: Tài sản & Khách thuê
  navPropertiesAndTenantsGroupName: 'Tài sản & Khách thuê',
  navPropertiesAndTenants: [
    {
      title: 'Chung cư mini',
      url: PATHS.PAGE.APARTMENTS.INDEX,
      icon: Building,
    },
    {
      title: 'Phòng',
      url: PATHS.PAGE.ROOMS.INDEX,
      icon: BedDouble,
    },
    {
      title: 'Khách thuê',
      url: PATHS.PAGE.TENANTS.INDEX,
      icon: Users,
    },
    {
      title: 'Hợp đồng',
      url: PATHS.PAGE.CONTRACTS.INDEX,
      icon: FilePenLine,
    },
  ],
  // Nhóm 3: Tài chính & Vận hành
  navFinanceAndOperationsGroupName: 'Tài chính & Vận hành',
  navFinanceAndOperations: [
    {
      title: 'Hóa đơn thanh toán',
      url: PATHS.PAGE.INVOICES,
      icon: ReceiptText,
    },
    {
      title: 'Yêu cầu / Báo hỏng',
      url: PATHS.PAGE.REQUEST,
      icon: HardHat,
    },
    {
      title: 'Thông báo',
      url: PATHS.PAGE.SENT_MESSAGE,
      icon: MessageCircleMore,
    },
  ],
  // Nhóm 4: Quản trị
  navManagementGroupName: 'Quản trị',
  navManagement: [
    {
      title: 'Nhân viên',
      url: PATHS.PAGE.EMPLOYEES.INDEX,
      icon: Users,
    },
  ],
  navMain: [
    {
      title: 'Chung cư mini',
      url: '#',
      icon: Building,
      isActive: false,
      items: [
        {
          title: 'Danh sách',
          url: PATHS.PAGE.APARTMENTS.INDEX,
        },
        {
          title: 'Thêm mới',
          url: PATHS.PAGE.APARTMENTS.CREATE,
        },
      ],
    },
    {
      title: 'Phòng',
      url: '#',
      icon: BedDouble,
      isActive: false,
      items: [
        {
          title: 'Danh sách',
          url: PATHS.PAGE.ROOMS.INDEX,
        },
      ],
    },
    {
      title: 'Người thuê',
      url: '#',
      icon: Users,
      isActive: false,
      items: [
        {
          title: 'Danh sách',
          url: PATHS.PAGE.TENANTS.INDEX,
        },
      ],
    },
    {
      title: 'Hóa đơn thanh toán',
      url: '#',
      icon: FileText,
      isActive: false,
      items: [
        {
          title: 'Danh sách',
          url: PATHS.PAGE.INVOICES,
        },
      ],
    },
    {
      title: 'Yêu cầu / Báo hỏng',
      url: '#',
      icon: FileX,
      isActive: false,
      items: [
        {
          title: 'Danh sách',
          url: PATHS.PAGE.REQUEST,
        },
      ],
    },
  ],
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const { user } = useAppSelector((state) => state.auth);
  const { setOpenMobile, state } = useSidebar();
  const isCollapsed = state === 'collapsed';

  const filteredNavData = React.useMemo(() => {
    const isAdmin = user?.roles?.includes('ADMIN');

    if (!isAdmin) {
      return {
        navOverview: data.navOverview,
        navPropertiesAndTenants: data.navPropertiesAndTenants,
        navFinanceAndOperations: data.navFinanceAndOperations,
        navManagement: data.navManagement,
      };
    }

    return {
      navOverview: data.navOverview,
      navPropertiesAndTenants: data.navPropertiesAndTenants,
      navFinanceAndOperations: data.navFinanceAndOperations,
      navManagement: data.navManagement,
    };
  }, [user?.roles]);

  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <CustomLink
                to={PATHS.PAGE.DASHBOARD}
                onClick={(e) => {
                  e.stopPropagation();
                  setOpenMobile(false);
                }}
              >
                {/* <div className="text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center rounded-lg bg-muted">
                  <img src="" alt="logo" className="" />
                </div> */}

                <div className="bg-primary text-primary-foreground flex size-8 items-center justify-center rounded-md shrink-0">
                  <GalleryVerticalEnd className="size-4" />
                </div>

                <div
                  className={cn(
                    'flex flex-col gap-0.5 leading-none transition-all ease-in-out',
                    isCollapsed && 'hidden'
                  )}
                >
                  <span className="font-medium">Mini Apartment</span>
                  <span className="text-xs text-sidebar-foreground">v1.0.0</span>
                </div>
              </CustomLink>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent className="beautiful-scrollbar">
        <NavMainButton items={filteredNavData.navOverview} groupName={data.navOverviewGroupName} />
        <NavMainButton
          items={filteredNavData.navPropertiesAndTenants}
          groupName={data.navPropertiesAndTenantsGroupName}
        />
        <NavMainButton
          items={filteredNavData.navFinanceAndOperations}
          groupName={data.navFinanceAndOperationsGroupName}
        />
        {filteredNavData?.navManagement && (
          <NavMainButton
            items={filteredNavData.navManagement}
            groupName={data.navManagementGroupName}
          />
        )}
        {/* <NavMain items={data.navMain} /> */}
      </SidebarContent>

      <SidebarFooter>
        <NavUser
          user={{
            avatar: user?.avatarUrl || '',
            name: user?.displayName || '',
            email: user?.email || '',
          }}
        />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
