export default function Footer() {
  return (
    <footer className="border-t mt-16">
      <div className="container py-10 grid grid-cols-2 md:grid-cols-4 gap-8 text-sm">
        <div className="col-span-2">
          <div className="font-bold text-lg">Julmi Fashion</div>
          <p className="text-neutral-600 mt-2 max-w-md">
            Performance wear with a minimalist edge. Built for sport, designed for life.
          </p>
        </div>
        <div>
          <div className="font-semibold">Help</div>
          <ul className="space-y-2 mt-3">
            <li>Support</li>
            <li>Returns</li>
            <li>Track Order</li>
          </ul>
        </div>
        <div>
          <div className="font-semibold">Company</div>
          <ul className="space-y-2 mt-3">
            <li>About</li>
            <li>Careers</li>
            <li>Press</li>
          </ul>
        </div>
      </div>
      <div className="border-t py-4 text-center text-xs text-neutral-500">
        © {new Date().getFullYear()} Julmi Fashion. All rights reserved.
      </div>
    </footer>
  );
}
