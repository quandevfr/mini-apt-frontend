// Libs
import { Link } from 'react-router';
import { Bell, CheckCheck, Settings } from 'lucide-react';
import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

// Components
import { Button } from '@/components/ui/button';
import {
  Popover,
  PopoverContent,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/components/ui/empty';
import { Separator } from '@/components/ui/separator';
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from '@/components/ui/item';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

// Others
import { cn } from '@/libs/utils';
import { formatLastLogin } from '@/libs/formatLastLogin';

const MOCK_NOTIFICATIONS = [
  {
    id: 1,
    employee: {
      id: '1',
      avatarUrl: 'https://i.pravatar.cc/150?img=5',
      username: 'Nguyễn Thị Minh Anh',
    },
    type: 'payment',
    title: 'Thanh toán tiền phòng',
    description: 'Phòng 302 vừa thanh toán $350.00 tiền thuê tháng này.',
    time: '2026-12-08T14:30:12.000Z',
    unread: true,
  },
  {
    id: 2,
    employee: {
      id: '2',
      avatarUrl: 'https://i.pravatar.cc/150?img=12',
      username: 'Trần Hoàng Nam',
    },
    type: 'tenant',
    title: 'Người thuê mới',
    description: 'Trần Minh Quân đã ký hợp đồng thuê Phòng 104.',
    time: '2026-12-08T09:55:12.000Z',
    unread: true,
  },
  {
    id: 3,
    employee: {
      id: '3',
      avatarUrl: 'https://i.pravatar.cc/150?img=45',
      username: 'Lê Thu Trang',
    },
    type: 'warning',
    title: 'Sắp hết hạn hợp đồng',
    description: 'Phòng 205 sẽ hết hạn hợp đồng trong 3 ngày nữa.',
    time: '2026-12-07T08:55:12.000Z',
    unread: false,
  },
  {
    id: 4,
    employee: {
      id: '4',
      avatarUrl: 'https://i.pravatar.cc/150?img=15',
      username: 'Phạm Đức Mạnh',
    },
    type: 'warning',
    title: 'Sắp hết hạn hợp đồng',
    description: 'Phòng 205 sẽ hết hạn hợp đồng trong 3 ngày nữa.',
    time: '2026-12-07T08:55:12.000Z',
    unread: true,
  },
  {
    id: 5,
    employee: {
      id: '1',
      avatarUrl: 'https://i.pravatar.cc/150?img=19',
      username: 'Nguyễn Thị Minh Anh',
    },
    type: 'payment',
    title: 'Thanh toán tiền phòng',
    description: 'Phòng 302 vừa thanh toán $350.00 tiền thuê tháng này.',
    time: '2026-12-07T08:55:12.000Z',
    unread: true,
  },
  {
    id: 6,
    employee: {
      id: '2',
      avatarUrl: 'https://i.pravatar.cc/150?img=32',
      username: 'Trần Hoàng Nam',
    },
    type: 'tenant',
    title: 'Người thuê mới',
    description: 'Trần Minh Quân đã ký hợp đồng thuê Phòng 104.',
    time: '2026-12-07T08:55:12.000Z',
    unread: true,
  },
  {
    id: 7,
    employee: {
      id: '3',
      avatarUrl: 'https://i.pravatar.cc/150?img=53',
      username: 'Lê Thu Trang',
    },
    type: 'warning',
    title: 'Sắp hết hạn hợp đồng',
    description: 'Phòng 205 sẽ hết hạn hợp đồng trong 3 ngày nữa.',
    time: '2026-12-07T08:55:12.000Z',
    unread: false,
  },
  {
    id: 8,
    employee: {
      id: '4',
      avatarUrl: 'https://i.pravatar.cc/150?img=26',
      username: 'Phạm Đức Mạnh',
    },
    type: 'warning',
    title: 'Sắp hết hạn hợp đồng',
    description: 'Phòng 205 sẽ hết hạn hợp đồng trong 3 ngày nữa.',
    time: '2026-12-07T08:55:12.000Z',
    unread: true,
  },
];

const MotionBell = motion.create(Bell);

const NotificationPopover = () => {
  const [notifications, setNotifications] = useState(MOCK_NOTIFICATIONS);
  const [activeTab, setActiveTab] = useState<string>('all');
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const unreadCount = notifications.filter((n) => n.unread).length;

  const markAllRead = () => {
    const markAll = MOCK_NOTIFICATIONS.map((n) => ({ ...n, unread: false }));
    setNotifications(markAll);
  };

  const markRead = (id: number) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, unread: false } : n)));
  };

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <Button aria-label="Thông báo" variant="outline" size="icon" className={cn('relative')}>
          <MotionBell
            className={cn('size-4')}
            animate={unreadCount ? { rotate: [0, -14, 12, -8, 4, 0] } : { rotate: 0 }}
            transition={{
              duration: 0.65,
              ease: 'easeInOut',
              repeat: Infinity,
              repeatDelay: 3,
            }}
            style={{ transformOrigin: 'top center' }}
          />

          <AnimatePresence>
            {unreadCount > 0 && (
              <motion.span
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                transition={{
                  type: 'spring',
                  stiffness: 500,
                  damping: 25,
                }}
                className={cn('absolute top-2 right-2 flex h-2 w-2')}
              >
                <span
                  className={cn('relative inline-flex h-1.5 w-1.5 rounded-full bg-destructive')}
                />
              </motion.span>
            )}
          </AnimatePresence>
        </Button>
      </PopoverTrigger>

      <PopoverContent align="end" sideOffset={8} className={cn('w-[400px] p-0 bg-[#171717]')}>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.18, ease: 'easeOut', delay: 0.2 }}
        >
          <PopoverHeader className={cn('p-4')}>
            <PopoverTitle className={cn('flex items-center justify-between gap-2')}>
              <span>Thông báo</span>

              <div className={cn('flex items-center gap-2')}>
                <Button
                  variant={'ghost'}
                  size={'sm'}
                  disabled={unreadCount === 0}
                  onClick={markAllRead}
                  className={cn(
                    'h-auto gap-1.5 px-2 py-1 text-xs font-normal text-muted-foreground hover:text-blue-400'
                  )}
                >
                  <CheckCheck className={cn('size-3.5')} /> <span>Đọc tất cả</span>
                </Button>

                <Button variant={'outline'} size={'icon-xs'}>
                  <Settings />
                </Button>
              </div>
            </PopoverTitle>
          </PopoverHeader>

          <div className={cn('')}>
            <Tabs value={activeTab} onValueChange={setActiveTab} className={cn('p-4 pt-0')}>
              <TabsList className={cn('relative bg-[#262626] w-full')}>
                <TabsTrigger
                  value="all"
                  className={cn(
                    'w-full relative z-10 flex items-center gap-2 bg-transparent shadow-none data-[state=active]:bg-transparent data-[state=active]:shadow-none'
                  )}
                >
                  {activeTab === 'all' && (
                    <motion.span
                      layoutId="notification-tab-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-md bg-[#FFFFFF] dark:bg-[#2F2F2F]"
                    />
                  )}
                  <span>Tất cả</span>
                </TabsTrigger>

                <TabsTrigger
                  value="unread"
                  className={cn(
                    'w-full relative z-10 flex items-center gap-2 bg-transparent shadow-none data-[state=active]:bg-transparent data-[state=active]:shadow-none'
                  )}
                >
                  {activeTab === 'unread' && (
                    <motion.span
                      layoutId="notification-tab-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-md bg-[#FFFFFF] dark:bg-[#2F2F2F]"
                    />
                  )}
                  <span>Chưa đọc</span>

                  {unreadCount > 0 && (
                    <Badge variant="secondary" className={cn('px-2')}>
                      {unreadCount}
                    </Badge>
                  )}
                </TabsTrigger>
              </TabsList>

              <TabsContent value="all" className={cn('')}>
                {notifications.length === 0 && (
                  <Empty className={cn('')}>
                    <EmptyHeader>
                      <EmptyMedia variant="icon" className={cn('dark:bg-[#2F2F2F]')}>
                        <Bell />
                      </EmptyMedia>

                      <EmptyTitle>Chưa có thông báo</EmptyTitle>

                      <EmptyDescription className="max-w-xs text-pretty">
                        Thông báo mới sẽ xuất hiện tại đây.
                      </EmptyDescription>
                    </EmptyHeader>
                  </Empty>
                )}

                <ItemGroup
                  className={cn('max-h-[min(400px,60vh)] overflow-y-auto overscroll-contain')}
                >
                  {notifications.map((notification) => {
                    return (
                      <Item
                        key={notification.id}
                        variant={notification.unread ? 'muted' : 'default'}
                        size={'sm'}
                        className={cn('cursor-pointer hover:bg-input/50')}
                        onClick={() => markRead(notification.id)}
                      >
                        <ItemMedia>
                          <Avatar className={cn('')}>
                            <AvatarImage
                              src={notification.employee.avatarUrl}
                              className={cn('object-cover')}
                            />

                            <AvatarFallback>
                              {notification.employee.username.charAt(0)}
                            </AvatarFallback>
                          </Avatar>
                        </ItemMedia>

                        <ItemContent className="gap-1">
                          <div className={cn('flex items-center justify-between gap-2')}>
                            <ItemTitle className={cn('line-clamp-1')}>
                              {notification.title}
                            </ItemTitle>

                            <span className={cn('shrink-0 text-muted-foreground text-xs')}>
                              {formatLastLogin(notification.time)}
                            </span>
                          </div>

                          <ItemDescription className={cn('line-clamp-2')}>
                            {notification.description}
                          </ItemDescription>
                        </ItemContent>
                      </Item>
                    );
                  })}
                </ItemGroup>
              </TabsContent>

              <TabsContent value="unread" className={cn('')}>
                {unreadCount === 0 && (
                  <Empty className={cn('')}>
                    <EmptyHeader>
                      <EmptyMedia variant="icon" className={cn('dark:bg-[#2F2F2F]')}>
                        <Bell />
                      </EmptyMedia>

                      <EmptyTitle>Chưa có thông báo</EmptyTitle>

                      <EmptyDescription className="max-w-xs text-pretty">
                        Thông báo mới sẽ xuất hiện tại đây.
                      </EmptyDescription>
                    </EmptyHeader>
                  </Empty>
                )}

                <ItemGroup
                  className={cn('max-h-[min(400px,60vh)] overflow-y-auto overscroll-contain')}
                >
                  {notifications
                    .filter((n) => n.unread == true)
                    .map((notification) => {
                      return (
                        <Item
                          key={notification.id}
                          variant={notification.unread ? 'muted' : 'default'}
                          size={'sm'}
                          className={cn('cursor-pointer hover:bg-input/50')}
                          onClick={() => markRead(notification.id)}
                        >
                          <ItemMedia>
                            <Avatar className={cn('')}>
                              <AvatarImage
                                src={notification.employee.avatarUrl}
                                className={cn('object-cover')}
                              />

                              <AvatarFallback>
                                {notification.employee.username.charAt(0)}
                              </AvatarFallback>
                            </Avatar>
                          </ItemMedia>

                          <ItemContent className="gap-1">
                            <div className={cn('flex items-center justify-between gap-2')}>
                              <ItemTitle className={cn('line-clamp-1')}>
                                {notification.title}
                              </ItemTitle>

                              <span className={cn('shrink-0 text-muted-foreground text-xs')}>
                                {formatLastLogin(notification.time)}
                              </span>
                            </div>

                            <ItemDescription className={cn('line-clamp-2')}>
                              {notification.description}
                            </ItemDescription>
                          </ItemContent>
                        </Item>
                      );
                    })}
                </ItemGroup>
              </TabsContent>
            </Tabs>

            <Separator />

            <Link
              to={'#'}
              onClick={() => setIsOpen(false)}
              className={cn('block p-2 text-center text-muted-foreground hover:text-blue-400')}
            >
              Xem tất cả thông báo
            </Link>
          </div>
        </motion.div>
      </PopoverContent>
    </Popover>
  );
};

export default NotificationPopover;
