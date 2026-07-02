export default function Footer() {
  const links = [
    "Meta",
    "About",
    "Blog",
    "Jobs",
    "Help",
    "API",
    "Privacy",
    "Terms",
    "Locations",
    "Instagram Lite",
    "Threads",
    "Contact Uploading & Non-Users",
    "Meta Verified",
  ];

  return (
    <footer className="hidden md:flex flex-col items-center gap-4 py-8 text-xs text-gray-500">
      <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 max-w-5xl">
        {links.map((link) => (
          <span
            key={link}
            className="cursor-pointer hover:text-gray-300"
          >
            {link}
          </span>
        ))}
      </div>

      <p>© 2026 Instagram from Meta</p>
    </footer>
  );
}