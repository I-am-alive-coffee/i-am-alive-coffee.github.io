import { ShoppingCartIcon } from '@heroicons/react/24/outline';
import clsx from 'clsx';

export default function OpenCart({
  className,
  quantity
}: {
  className?: string;
  quantity?: number;
}) {
  return (
    <div className="bg-main-red-barn relative flex items-center rounded-full p-3.5">
      <ShoppingCartIcon className={clsx('h-6 transition-all ease-in-out', className)} />

      {quantity ? (
        <div className="bg-main-red-barn absolute top-0 right-0 -mt-2 -mr-2 h-4 w-4 rounded-full text-[11px] leading-normal font-medium text-white">
          {quantity}
        </div>
      ) : null}
    </div>
  );
}
