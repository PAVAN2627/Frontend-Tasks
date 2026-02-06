const DhabaHeader = () => {
  return (
    <div className="flex flex-wrap gap-2 p-2">
      {/* Welcome Box */}
      <div className="dhaba-box flex-shrink-0">
        <p className="font-bold italic text-foreground">Welcome to</p>
        <p className="font-bold italic text-foreground">Dhaba tha</p>
        <p className="font-bold italic text-foreground">You get</p>
        <p className="font-bold italic text-foreground">quality</p>
        <p className="font-bold italic text-foreground">perfect</p>
      </div>

      {/* Navigation */}
      <div className="dhaba-box flex-shrink-0">
        <nav className="flex flex-col gap-1">
          <span className="text-foreground font-semibold">Home Menu review</span>
          <span className="text-foreground font-semibold">contact us</span>
        </nav>
      </div>

      {/* Contact Info */}
      <div className="dhaba-box flex-1 min-w-[150px]">
        <p className="text-foreground text-sm">Email:</p>
        <p className="text-foreground text-sm font-semibold">sadwanr@gmail.com</p>
        <p className="text-foreground text-sm mt-1">If you find any</p>
        <p className="text-foreground text-sm">complain</p>
        <p className="text-foreground text-sm mt-1">Contact</p>
        <p className="text-foreground text-sm">no:8709451380</p>
      </div>
    </div>
  );
};

export default DhabaHeader;
