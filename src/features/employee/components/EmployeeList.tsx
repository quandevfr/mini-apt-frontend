// Libs
import {
  IconChecks,
  IconDotsVertical,
  IconEye,
  IconLoader,
  IconLock,
  IconLockOpen,
  IconPencil,
} from '@tabler/icons-react';
import type { ColumnDef } from '@tanstack/react-table';

// Components
import { DataTableDefault, type DataTableDefaultQuery } from '@/components/DataTableDefault';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Item, ItemContent, ItemDescription, ItemMedia, ItemTitle } from '@/components/ui/item';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';

// Others
import { cn } from '@/libs/utils';
import { EMPTY_CELL_VALUE } from '@/utils/constants/common';
import { formatFullDateTime, formatLastLogin } from '@/libs/formatLastLogin';
import { getAvatarInitials } from '@/utils/helpers';

export type Employee = {
  id: string;
  avatarUrl?: string;
  username: string;
  email: string;
  phoneNumber: string;
  role: string;
  gender: string;
  assignBuildings: { id: string; name: string }[];
  status: string;
  registeredDate: string;
  lastLoginAt: string | null;
};

const data: Employee[] = [
  {
    id: '1',
    avatarUrl:
      'https://images.pexels.com/photos/37303431/pexels-photo-37303431.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    username: 'Nguyễn Thị Minh Anh',
    email: 'minhanh.nguyen@miniapartment.vn',
    phoneNumber: '0987654321',
    role: '0002',
    gender: 'female',
    assignBuildings: [{ id: '1', name: 'The Matrix One' }],
    status: 'active',
    registeredDate: '2026-02-22T00:00:00.000Z',
    lastLoginAt: '2026-12-02T08:55:12.000Z',
  },
  {
    id: '2',
    avatarUrl:
      'https://images.pexels.com/photos/26524771/pexels-photo-26524771.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    username: 'Trần Hoàng Nam',
    email: 'nam.tran@miniapartment.vn',
    phoneNumber: '0912345678',
    role: '0002',
    gender: 'male',
    assignBuildings: [{ id: '2', name: 'Vinhome Smart City' }],
    status: 'active',
    registeredDate: '2026-02-28T00:00:00.000Z',
    lastLoginAt: '2026-12-02T08:30:40.000Z',
  },
  {
    id: '3',
    avatarUrl:
      'https://images.pexels.com/photos/31716100/pexels-photo-31716100.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    username: 'Lê Thu Trang',
    email: 'trang.le@miniapartment.vn',
    phoneNumber: '0934567890',
    role: '0002',
    gender: 'female',
    assignBuildings: [{ id: '3', name: 'My Đinh Pean' }],
    status: 'active',
    registeredDate: '2026-02-24T00:00:00.000Z',
    lastLoginAt: '2026-12-02T04:18:25.000Z',
  },
  {
    id: '4',
    avatarUrl:
      'https://images.pexels.com/photos/26524778/pexels-photo-26524778.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    username: 'Phạm Đức Mạnh',
    email: 'manh.pham@miniapartment.vn',
    phoneNumber: '0978112233',
    role: '0002',
    gender: 'male',
    assignBuildings: [],
    status: 'locked',
    registeredDate: '2026-02-21T00:00:00.000Z',
    lastLoginAt: '2026-11-28T10:12:00.000Z',
  },
  {
    id: '5',
    avatarUrl:
      'https://images.pexels.com/photos/26425563/pexels-photo-26425563.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    username: 'Vũ Khánh Linh',
    email: 'linh.vu@miniapartment.vn',
    phoneNumber: '0905667788',
    role: '0002',
    gender: 'female',
    assignBuildings: [],
    status: 'pending',
    registeredDate: '2026-02-19T00:00:00.000Z',
    lastLoginAt: '2026-12-02T07:45:10.000Z',
  },
  {
    id: '6',
    avatarUrl: '',
    username: 'Đặng Quốc Bảo',
    email: 'bao.dang@miniapartment.vn',
    phoneNumber: '0961223344',
    role: '0002',
    gender: 'male',
    assignBuildings: [
      { id: '6', name: 'Vinhomes Ocean Park ash dasdh asd kjah' },
      { id: '7', name: 'Vinhomes Ocean Park 2' },
      { id: '8', name: 'Vinhomes Ocean Park 3' },
    ],
    status: 'pending',
    registeredDate: '2026-02-15T00:00:00.000Z',
    lastLoginAt: '2026-12-01T14:20:05.000Z',
  },
  {
    id: '7',
    avatarUrl:
      'https://images.pexels.com/photos/35146280/pexels-photo-35146280.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    username: 'Bùi Thanh Hà',
    email: 'ha.bui@miniapartment.vn',
    phoneNumber: '0945778899',
    role: '0002',
    gender: 'female',
    assignBuildings: [],
    status: 'active',
    registeredDate: '2026-02-12T00:00:00.000Z',
    lastLoginAt: '2026-12-01T09:05:33.000Z',
  },
  {
    id: '8',
    avatarUrl: '',
    username: 'Ngô Minh Tuấn',
    email: 'tuan.ngo@miniapartment.vn',
    phoneNumber: '0919334455',
    role: '0002',
    gender: 'male',
    assignBuildings: [],
    status: 'locked',
    registeredDate: '2026-08-06T00:00:00.000Z',
    lastLoginAt: '2026-11-30T16:40:18.000Z',
  },
  {
    id: '9',
    avatarUrl:
      'https://images.pexels.com/photos/32776462/pexels-photo-32776462.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    username: 'Đỗ Phương Thảo',
    email: 'thao.do@miniapartment.vn',
    phoneNumber: '0982556677',
    role: '0002',
    gender: 'female',
    assignBuildings: [],
    status: 'active',
    registeredDate: '2026-03-21T00:00:00.000Z',
    lastLoginAt: '2026-12-02T08:15:50.000Z',
  },
  {
    id: '10',
    avatarUrl: '',
    username: 'Hoàng Gia Huy',
    email: 'huy.hoang@miniapartment.vn',
    phoneNumber: '0932889900',
    role: '0002',
    gender: 'male',
    assignBuildings: [],
    status: 'active',
    registeredDate: '2026-05-10T00:00:00.000Z',
    lastLoginAt: '2026-12-02T08:50:02.000Z',
  },
];

export const columns: ColumnDef<Employee>[] = [
  {
    id: 'select',
    header: ({ table }) => (
      <div className="flex items-center pl-2">
        <Checkbox
          checked={
            table.getIsAllPageRowsSelected() ||
            (table.getIsSomePageRowsSelected() && 'indeterminate')
          }
          onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
          aria-label="Select all"
          className="rounded"
        />
      </div>
    ),
    cell: ({ row }) => (
      <div className="flex items-center pl-2">
        <Checkbox
          checked={row.getIsSelected()}
          onCheckedChange={(value) => row.toggleSelected(!!value)}
          aria-label="Select row"
          className="rounded"
        />
      </div>
    ),
    size: 30,
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: 'username',
    header: 'Họ & Tên',
    cell: ({ row }) => {
      const { username, email, avatarUrl } = row.original;
      return (
        <Item className={cn('flex items-center flex-nowrap')}>
          <ItemMedia className={cn('relative')}>
            <Avatar className={cn('size-10')}>
              <AvatarImage src={avatarUrl} alt="avatar" className={cn('object-cover')} />
              <AvatarFallback>{getAvatarInitials(username)}</AvatarFallback>
            </Avatar>
          </ItemMedia>

          <ItemContent>
            <ItemTitle>{username || '--'}</ItemTitle>
            <ItemDescription>{email || '--'}</ItemDescription>
          </ItemContent>
        </Item>
      );
    },
  },
  {
    accessorKey: 'role',
    header: 'Vai trò',
    cell: ({ row }) => {
      const { role } = row.original;

      const roleLabel = role === '0002' ? 'Quản lý' : '--';

      return (
        <Badge variant="secondary" className="shrink-0 text-sm font-normal">
          {roleLabel}
        </Badge>
      );
    },
  },
  {
    accessorKey: 'assignBuildings',
    header: 'Tòa nhà quản lý',
    cell: ({ row }) => {
      const { assignBuildings } = row.original;

      if (assignBuildings.length === 0) {
        return <div className="capitalize text-muted-foreground">--</div>;
      }

      const visibleBuildings = assignBuildings.slice(0, 1).map((b) => b.name);
      const remainingCount = assignBuildings.length - visibleBuildings.length;

      return (
        <div className="flex items-center gap-2">
          <span className="line-clamp-1">{visibleBuildings[0]}</span>
          {remainingCount !== 0 && (
            <Badge variant="secondary" className="shrink-0">{`+${remainingCount}`}</Badge>
          )}
        </div>
      );
    },
  },
  {
    accessorKey: 'registeredDate',
    header: 'Ngày đăng ký',
    cell: ({ row }) => {
      const { registeredDate } = row.original;

      function formatViDateLocal(input?: string | Date | null): string {
        if (!input) return '—';

        const date = input instanceof Date ? input : new Date(input);
        if (Number.isNaN(date.getTime())) return '—';

        const day = date.getDate();
        const month = date.getMonth() + 1;
        const year = date.getFullYear();

        return `${day} Tháng ${month}, ${year}`;
      }

      return <div className="capitalize">{formatViDateLocal(registeredDate)}</div>;
    },
  },
  {
    accessorKey: 'lastLoginAt',
    header: 'Đăng nhập lần cuối',
    cell: ({ row }) => {
      const { lastLoginAt } = row.original;

      const label = formatLastLogin(lastLoginAt);

      if (!lastLoginAt) {
        return <span className="text-sm text-muted-foreground italic">{label}</span>;
      }

      return (
        <Tooltip>
          <TooltipTrigger asChild>
            <time dateTime={lastLoginAt} className="text-sm text-muted-foreground">
              {label}
            </time>
          </TooltipTrigger>
          <TooltipContent>{formatFullDateTime(lastLoginAt)}</TooltipContent>
        </Tooltip>
      );
    },
  },
  {
    accessorKey: 'status',
    header: 'Trạng thái tài khoản',
    cell: ({ row }) => {
      const STATUS_CONFIG = {
        active: {
          label: (
            <div className={cn('flex items-center gap-1')}>
              <IconChecks stroke={2} className={cn('size-4')} />
              <span className="text-nowrap">Đã kích hoạt</span>
            </div>
          ),
          className: 'dark:bg-status-success-dark bg-status-success text-status-success-foreground',
        },
        pending: {
          label: (
            <div className={cn('flex items-center gap-1')}>
              <IconLoader stroke={2} className={cn('size-4')} />
              <span className="text-nowrap">Chờ xác nhận</span>
            </div>
          ),
          className: 'dark:bg-status-pending-dark bg-status-pending text-status-pending-foreground',
        },
        locked: {
          label: (
            <div className={cn('flex items-center gap-1')}>
              <IconLock stroke={2} className={cn('size-4')} />
              <span className="text-nowrap">Đã khóa</span>
            </div>
          ),
          className: 'dark:bg-status-danger bg-status-danger text-status-danger-foreground',
        },
      };

      const status = row.original.status as keyof typeof STATUS_CONFIG;

      const config = STATUS_CONFIG[status] || EMPTY_CELL_VALUE;

      return (
        <Badge
          className={cn(
            'flex items-center gap-1.5 px-2 py-1 w-fit font-medium pointer-events-none',
            config.className
          )}
        >
          {config.label}
        </Badge>
      );
    },
  },
  {
    id: 'actions',
    enableHiding: false,
    size: 50,
    cell: ({ row }) => {
      const { status } = row.original;

      const isLocked = status === 'locked';
      const LockIcon = isLocked ? IconLockOpen : IconLock;

      return (
        <div className=" flex items-center justify-end pr-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                className="data-[state=open]:bg-muted text-muted-foreground flex size-8"
                size={'icon'}
              >
                <IconDotsVertical />
                <span className="sr-only">Open menu</span>
              </Button>
            </DropdownMenuTrigger>

            <DropdownMenuContent align="end" className="w-42">
              <DropdownMenuItem>
                <IconEye stroke={2} /> Xem chi tiết
              </DropdownMenuItem>
              <DropdownMenuItem>
                <IconPencil stroke={2} /> Chỉnh sửa
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem variant={isLocked ? 'default' : 'destructive'}>
                <LockIcon />
                {isLocked ? 'Mở khóa tài khoản' : 'Khóa tài khoản'}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      );
    },
  },
];

const EmployeeList = () => {
  const handleRowClick = (employee: Employee) => {
    console.log(`Clicked employee: `, employee);
  };

  const handleQueryChange = (query: DataTableDefaultQuery) => {
    console.log(`Query: ${JSON.stringify(query)}`);
  };

  return (
    <DataTableDefault
      data={data}
      columns={columns}
      totalCount={55}
      onRowClick={handleRowClick}
      getRowId={(employee, index) => employee.id || `row-${index}`}
      loading={false}
      onQueryChange={handleQueryChange}
      enableSearch={false}
      enableColumnVisibility={false}
    />
  );
};

export default EmployeeList;
