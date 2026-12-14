import { useCallback, useRef, useState } from 'react';
import Link from 'next/link';

import CCard from '@/components/CCard';
import { Bell, Typography } from '@/assets';
import { ExternalLinks } from '@/constants/pages';
import useOutsideClickHandler from '@/hooks/useOutsideClickHandler';

import Notification from '../Notification';

const Header = () => {
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const notificationRef = useRef<HTMLDivElement>(null);

  const closeNotification = useCallback(() => {
    setIsNotificationOpen(false);
  }, []);

  useOutsideClickHandler(isNotificationOpen, closeNotification, notificationRef);

  return (
    <CCard
      className="relative flex justify-between w-full items-center py-4 px-6 mobile:px-4 mobile:fixed mobile:top-0 mobile:right-0 mobile:left-0 mobile:h-16
        desktop:mb-[10px] mobile:rounded-none mobile:!border-t-0 z-40"
      borderColor="rgba(5, 1, 66, 0.10)"
      bgColor="white"
    >
      <Link href={ExternalLinks.LANDING} target="blank" className="cursor-pointer">
        <Typography />
      </Link>
      <div className="flex shrink-0 items-center gap-3 mobile:gap-2">
        <a
          href={ExternalLinks.DOCS}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-10 items-center rounded-[10px] px-4 text-sm font-medium text-darkGreen hover:bg-lightGray focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-darkGreen mobile:px-3"
        >
          Docs
        </a>
        <div ref={notificationRef}>
          <button
            type="button"
            className="size-10 flex justify-center items-center border border-[#F2F4F7] rounded-[10px]"
            aria-label="Notifications"
            aria-expanded={isNotificationOpen}
            aria-controls={isNotificationOpen ? 'dashboard-notifications' : undefined}
            onClick={() => setIsNotificationOpen((isOpen) => !isOpen)}
          >
            <Bell />
          </button>
          {isNotificationOpen && <Notification />}
        </div>
      </div>
    </CCard>
  );
};

export default Header;
