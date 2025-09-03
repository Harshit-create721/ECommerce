import ProfileModal from "./ProfileModal";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center p-4 shadow-md">
      <h1 className="text-2xl font-bold">ShopLune</h1>
      <div className="flex gap-4 items-center">
        {/* Other nav items */}
        <ProfileModal /> {/* <-- Profile button with modal */}
      </div>
    </nav>
  );
}
