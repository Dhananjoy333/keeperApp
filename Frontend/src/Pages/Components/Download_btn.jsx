import { ArrowDown } from 'lucide-react';

const DownloadButton = (props) => { 
  return (
    <div className="flex relative items-center justify-center">
      <button
        onClick={props.onClick}
        className="group absolute top-1 right-65 flex items-center justify-center w-50 h-50 rounded-full border-4 border-blue-400 bg-white text-blue-500 transition-all duration-300 hover:bg-blue-500 hover:text-white hover:scale-110 hover:cursor-pointer active:scale-95 shadow-md hover:shadow-lg"
        aria-label="Download"
      >
        {/* The "Circular Ring" is the button border itself */}
        <ArrowDown size={100} strokeWidth={2.5} className="transition-transform group-hover:translate-y-1" />
        
        {/* Optional: Subtle pulse effect on hover */}
        <span className="absolute inset-0 rounded-full border-4 border-blue-400 opacity-0 group-hover:animate-ping"></span>
      </button>
    </div>
  );
};

export default DownloadButton;