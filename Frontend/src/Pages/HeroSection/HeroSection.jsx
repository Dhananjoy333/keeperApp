import { useState,useEffect } from 'react'
import NoteCard from '../Components/NoteCard'
import { AnimatePresence } from 'framer-motion'
import { useNavigate } from "react-router-dom";
import ProfileMenu from '../Components/ProfileMenu';
import axios from "axios"
import "./heroSection.css"
const Backend_URL = import.meta.env.VITE_API_URL;

const heroSection = () => {
  // states
  const [notes,setNotes] = useState({
    title : "",
    content : ""
  })
  const [store,setStore] = useState([])
  const navigate = useNavigate()
  const [user,setUser] = useState(null)

  //useEffect run once when website load to check if user is authenticated or not
  useEffect(() => {
      axios.get(`${Backend_URL}/user`,{withCredentials: true})
      .then(res => {
        setUser(res.data.user)
      })
      .catch(() => {
        setUser(null)
      })     
  },[])

  //useEffect to see if user already has some notes
  useEffect(()=>{
    if (!user){
      return
    }
    axios.get(`${Backend_URL}/notes`,{withCredentials: true})
    .then(res => {
      setStore(res.data.notes)
    })
    .catch(err => console.log(err))
  },[user])

  // functions
  const handleChange = (e) =>{
    const {name,value} = e.target
    setNotes(prevVal=>{
        return {
          ...prevVal,
          [name] : value,
      }
    })
  }

  const handleClick = async () =>{
    // GUEST MODE
  if (!user) {
    setStore(prev => [...prev, notes]);
    setNotes({ title: "", content: "" });
    return;
  }

  //logged in mode
    try{
      const res = await axios.post(`${Backend_URL}/notes`,
        notes,
        {withCredentials:true}
      )
      setStore(prevVal=>{
        return [...prevVal,res.data.note]
      })
      setNotes({
      title : "",content : ""})
    }catch(err){
      console.log(err)
    }
  }

const handleDelete = async (note) => {
  // GUEST MODE
  if (!note.id) {
    setStore(prev => prev.filter(n => n !== note));
    return;
  }

  // LOGGED-IN MODE
  try {
    await axios.delete(
      `${Backend_URL}/notes/${note.id}`,
      { withCredentials: true }
    );

    setStore(prev => prev.filter(n => n.id !== note.id));
  } catch (err) {
    console.error("Delete failed", err);
  }
};

const handleLogin = () =>{
  navigate("/Login")
}

const handleMyAccount = () =>{
  navigate("/My_account")
}

  return (
    <>
      <div className='flex flex-col min-h-screen hero_section'>
        <div className='bg-amber-300 h-26 flex justify-between'>
          <h1 className='text-amber-50 text-5xl pt-6 pl-10'>Keeper</h1>
          <div className='pr-10 pt-8'>
            {user? 
              (<ProfileMenu
              img_src = {`http://localhost:3000${user.profile}`}
              name= {user.first_name + " " + user.last_name}
              onClick_myAccount={handleMyAccount}/>)
              :(<button className="button type1" onClick={handleLogin}>
                <span className="btn-txt">Login</span>
              </button>)
            }
          </div>                    
        </div>
        <div className='relative flex flex-col items-center mt-6'>
          <div className="flex flex-col shadow-lg rounded-2xl overflow-hidden">
          <input 
            type="text" 
            name = "title"
            value={notes.title} 
            onChange={handleChange}
            className='w-178 h-25 rounded-t-2xl pl-[30px] placeholder:text-2xl placeholder:pl-8 focus:outline-none' 
            placeholder='Title'/>
          <textarea 
            type="text" 
            name="content"
            value={notes.content} 
            onChange={handleChange}
            className='w-178 h-60 rounded-b-2xl pl-[30px] placeholder:text-2xl placeholder:pl-8 focus:outline-none'
            placeholder='Take a note...'/>
          </div>
          <button 
            className='absolute right-[970px] top-[300px] h-18 w-18 rounded-full bg-amber-300 hover:cursor-pointer'
            onClick={handleClick}>
            <i className="uil uil-plus text-5xl text-white"></i>
          </button>
        </div>
        
      {store.length > 0 && (
        <>
          <div className="self-center absolute translate-y-[550px] h-[80px] w-[200px] bg-yellow-500 flex 
                          items-center justify-center text-white font-bold trapezoid-box">
            Notes
          </div>
          <div className="relative w-100% mx-8 mt-[150px] flex-1 bg-yellow-500 octagon-box">
              <div className="absolute inset-[12px] bg-[rgb(218,219,219)] octagon-box"></div>           
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-60 gap-y-30 my-10 px-16 items-start">
                <AnimatePresence>
                  {store.map((note,index)=>{
                    return(
                    <NoteCard 
                    key={note.id ?? index}
                    note={note}
                    onDelete={handleDelete}/>
                  )
                  })}
                </AnimatePresence>
              </div>
          </div>
        </>
      )}
    </div>
    </>
  )
}

export default heroSection