import { motion } from 'framer-motion';

const NoteCard = ({note, onDelete}) => {
  return (
    <motion.div
      className="relative w-80 transform -skew-x-2 -skew-y-2"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.2 } }}
      transition={{ type: "spring", stiffness: 200, damping: 20, delay: 0.2 }}
    >
      {/* Main card body with the Borderlands style */}
      <div
        className="
          relative w-80 p-6 bg-yellow-200
          border-[5px] border-black rounded-lg
          shadow-[10px_10px_0px_0px_rgba(0,0,0,1)]
          transform rotate-1
        "
     >
        <div className="relative transform -rotate-1">
          <h2 className="text-2xl font-extrabold text-center uppercase border-b-4 border-black pb-2 mb-4">
            {note.title}
          </h2>
          <p className="text-base text-center leading-relaxed">
            {note.content}
          </p>
          <div className='flex justify-end'>
            <button className='hover:cursor-pointer border-2 bg-red-500 rounded-md hover:bg-red-600' onClick={()=>onDelete(note)}>Delete</button>
          </div>
        </div>
      </div>

      {/* The Animated Pin */}

      <motion.div
        className="absolute -top-3 left-1/2 transform -translate-x-1/2 z-10"
        initial={{ y: -50, rotate: -45 }}
        animate={{ y: 0, rotate: 0 }}
        transition={{
          type: "spring",
          stiffness: 400,
          damping: 10,
          delay: 0.5,
        }}
      >

        {/* This div creates the pin head and point using pseudo-elements */}
        <div className="relative w-6 h-6 rounded-full bg-red-600 border-2 border-black">
          {/* The pin shaft, which will be scaled down */}
         <motion.div
            className="absolute top-full left-1/2 transform -translate-x-1/2 w-1 h-8 bg-gray-500 rounded-b-full border-black border-t-0 border-l-2 border-r-2 border-b-2"
            initial={{ scaleY: 1 }}
            animate={{ scaleY: 0.1 }}
            transition={{ delay: 0.5, duration: 0.2 }}
          ></motion.div>
        </div>
      </motion.div>

      {/* SVG filter for the scribble effect */}
      <svg className="absolute w-0 h-0 overflow-hidden">
        <filter id="scribble-react" x="0" y="0" width="100%" height="100%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.05"
            numOctaves="1"
            result="noise"
          />

          <feDisplacementMap
            in="SourceGraphic"
            in2="noise"
            scale="10"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </svg>

      {/* The div that uses the SVG filter to create the scribbled border effect */}
      <div
        className="
          absolute inset-0
          border-black border-[5px] rounded-lg
          transform -skew-x-2 -skew-y-2 pointer-events-none
        "
       style={{ filter: "url(#scribble-react)" }}
      ></div>

    </motion.div>

  )

}



export default NoteCard