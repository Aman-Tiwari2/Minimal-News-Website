import Link from "next/link";

export default function CategoryBar() {
  return (
    <div className="w-full sticky top-0 z-50 bg-white">

      {/* MOBILE: horizontal scroll */}
      <div className="flex lg:hidden overflow-x-auto whitespace-nowrap px-4 py-3 space-x-6 text-sm font-semibold scrollbar-hide shadow-md">
        <Link className="cursor-pointer text-gray-700 hover:text-red-600" href='/'>India</Link>
        <Link className="cursor-pointer text-gray-700 hover:text-red-600" href='/'>World</Link>
        <Link className="cursor-pointer text-gray-700 hover:text-red-600" href='/'>Sports</Link>
        <Link className="cursor-pointer text-gray-700 hover:text-red-600" href='/'>Technology</Link>
        <Link className="cursor-pointer text-gray-700 hover:text-red-600" href='/'>Business</Link>
        <Link className="cursor-pointer text-gray-700 hover:text-red-600" href='/'>Entertainment</Link>
      </div>

      {/* DESKTOP: evenly spaced center menu */}
      <div className="hidden lg:flex justify-center gap-10 py-3 text-base font-semibold shadow-md">
        <Link className="cursor-pointer text-gray-700 hover:text-red-600" href='/'>India</Link>
        <Link className="cursor-pointer text-gray-700 hover:text-red-600" href='/'>World</Link>
        <Link className="cursor-pointer text-gray-700 hover:text-red-600" href='/'>Sports</Link>
        <Link className="cursor-pointer text-gray-700 hover:text-red-600" href='/'>Technology</Link>
        <Link className="cursor-pointer text-gray-700 hover:text-red-600" href='/'>Business</Link>
        <Link className="cursor-pointer text-gray-700 hover:text-red-600" href='/'>Entertainment</Link>
      </div>

    </div>
  );
}
