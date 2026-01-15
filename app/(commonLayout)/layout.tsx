import { Navbar1 } from "@/components/navbar1";

const CommonLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      <Navbar1></Navbar1>
      <div className="w-11/12 mx-auto">{children}</div>
    </>
  );
};

export default CommonLayout;
