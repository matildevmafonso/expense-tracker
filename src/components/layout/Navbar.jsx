export default function Navbar() {
  return (
    <nav className="fixed bottom-5 left-1/2 -translate-x-1/2">
        <div className="bg-primary/60 border border-white/30 px-8 py-3 rounded-full flex gap-10 shadow-2xl">
          <span className="text-white cursor-pointer">Home</span>
          <span className="text-white/50 cursor-pointer">Transactions</span>
          <span className="text-white/50 cursor-pointer">Accounts</span>
          <span className="text-white/50 cursor-pointer">Settings</span>
        </div>
      </nav>
  );
}