import Link from "next/link";

const PracticeLayout = ({
  children,
  marketingSlot,
  salesSlot,
}: {
  children: React.ReactNode;
  marketingSlot: React.ReactNode;
  salesSlot: React.ReactNode;
}) => {
  return (
    <div className="py-5 px-10 space-y-5">
      <div className="space-x-2">
        <Link
          className="border-2 px-4 py-2 rounded-xl bg-gray-100"
          href={"/development"}
        >
          Development
        </Link>
        <Link
          className="border-2 px-4 py-2 rounded-xl bg-gray-100"
          href={"/marketing"}
        >
          Marketing
        </Link>
        <Link
          className="border-2 px-4 py-2 rounded-xl bg-gray-100"
          href={"/marketing/settings"}
        >
          settings
        </Link>
        <Link
          className="border-2 px-4 py-2 rounded-xl bg-gray-100"
          href={"/sales"}
        >
          Sales
        </Link>
      </div>

      <div className="flex space-x-2">
        {marketingSlot}
        {salesSlot}
      </div>

      {children}
    </div>
  );
};

export default PracticeLayout;
