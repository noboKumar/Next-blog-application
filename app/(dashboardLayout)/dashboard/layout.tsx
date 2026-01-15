import Link from "next/link";

const AnalyticsLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="space-y-5">
      <div className="space-x-2">
        <Link
          className="border-2 px-4 py-2 rounded-xl bg-gray-100"
          href={"/dashboard"}
        >
          Dashboard Home
        </Link>
        <Link
          className="border-2 px-4 py-2 rounded-xl bg-gray-100"
          href={"/dashboard/monthly"}
        >
          Monthly
        </Link>
        <Link
          className="border-2 px-4 py-2 rounded-xl bg-gray-100"
          href={"/dashboard/weekly"}
        >
          Weekly
        </Link>
      </div>
      {children}
    </div>
  );
};

export default AnalyticsLayout;
