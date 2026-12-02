import { cn } from '@/libs/utils';
import { AnimatePresence, motion, stagger } from 'motion/react';

type ActivityStatus = 'done' | 'pending' | 'error';

type ActivityItem = {
  id: string;
  time: string;
  label: string;
  status?: ActivityStatus;
};

type ActivityProps = {
  items: ActivityItem[];
};

const Activity = (props: ActivityProps) => {
  const { items } = props;

  return (
    <AnimatePresence mode="wait">
      <motion.ol
        initial="hidden"
        animate="visible"
        exit="hidden"
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: { delayChildren: stagger(0.035, { startDelay: 0.5 }) },
          },
        }}
        className="space-y-4"
      >
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          const isPending = item.status === 'pending';

          return (
            <motion.li
              key={item.id}
              variants={{
                hidden: { opacity: 0, y: 5 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.16, ease: 'easeOut' },
                },
              }}
              className="relative pl-5"
            >
              {!isLast && (
                <span className="absolute left-[3.5px] top-[10px] h-[calc(100%+7.5px)] w-px bg-border"></span>
              )}

              <span
                className={cn(
                  'absolute left-0 top-[1.5px] z-10 size-2 rounded-full',
                  isPending ? 'bg-blue-400 ring-4 ring-blue-400/15' : 'bg-muted-foreground'
                )}
              ></span>

              <time className={cn('block text-muted-foreground text-xs leading-none')}>
                {item.time}
              </time>

              <p className={cn('mt-1 text-sm', isPending ? 'text-blue-400' : 'text-foreground')}>
                {item.label}
              </p>
            </motion.li>
          );
        })}
      </motion.ol>
    </AnimatePresence>
  );
};

export default Activity;
