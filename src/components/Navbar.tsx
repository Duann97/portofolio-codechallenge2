"use client";
const Navbar = () => {
  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  }
  return (
    <div className="flex space-x-4 gap-2 border justify-end text-white">
      <button className  = " rounded hover:bg-gray-300" onClick={() => scrollToSection("home")}>Home</button>
      <button className=  "rounded hover:bg-gray-300" onClick={() => scrollToSection("contact")}>Contact</button>
      <button className=" rounded hover:bg-gray-300" onClick={() => scrollToSection("about")}>About</button>
    </div>
  );
};

export default Navbar;
