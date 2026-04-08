// components/ui/SocialInput.tsx
"use client";

interface Props {
  value: string;
  placeholder: string;
  onChange: (value: string) => void;
  onEnter?: () => void;
  color?: "blue" | "pink" | "red";
}

export default function input({
  value,
  placeholder,
  onChange,
  onEnter,
  color = "blue",
}: Props) {
  const colorMap = {
    blue: "focus:bg-blue-100",
    pink: "focus:bg-pink-100",
    red: "focus:bg-red-100",
  };

  return (
    <input
      type="text"
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      onKeyDown={(e) => {
        if (e.key === "Enter" && onEnter) {
          onEnter();
        }
      }}
      className={`h-14 px-5 border-4 border-black font-semibold
      outline-none shadow-[4px_4px_0px_#000] ${colorMap[color]}`}
    />
  );
}