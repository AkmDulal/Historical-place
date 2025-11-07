import { Landmark } from "lucide-react";

export default function LoadingSpinner({ label = "Loading..." }) {
  return (
    <div className="text-center p-10 text-xl font-semibold">
      <Landmark className="w-8 h-8 animate-spin inline mr-2 text-blue-500" />
      {label}
    </div>
  );
}
