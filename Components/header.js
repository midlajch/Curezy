'use client';
export default function Header({ title }) {
  return (
    <header className="bg-[#1f2937] px-6 py-4 shadow-md">
      <h2 className="text-2xl text-white font-semibold">{title}</h2>
    </header>
  );
}
