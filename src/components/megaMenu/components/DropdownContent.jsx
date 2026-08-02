import { ArrowRight } from "lucide-react";

function DropdownContent() {
  return (
    <div className="p-6 rounded-xl w-70 h-48 flex flex-col justify-between border border-[#2D2F331A] bg-white z-2">
      <p>Lorem</p>
      <p>Lorem Lorem</p>
      <div className="flex gap-1">
        <p>Lorem Lorem Lorem</p>
        <p>
          <ArrowRight />
        </p>
      </div>

      <p>Lorem Lorem Lorem Lorem</p>
    </div>
  );
}

export default DropdownContent;
