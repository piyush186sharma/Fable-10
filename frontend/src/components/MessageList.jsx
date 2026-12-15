import React, { useEffect, useRef } from 'react'
import { useSelector } from 'react-redux'
import MessageBubble from './MessageBubble'
import LoadingAnimation from './LoadingAnimation'

function MessageList() {
    const {selectedConversation}=useSelector(state=>state.conversation)
    const {messages,isLoading}=useSelector(state=>state.message)
    const bottemRef=useRef(null)
   
   useEffect(()=>{
       requestAnimationFrame(()=>{
        bottemRef?.current?.scrollIntoView({
          behavior:"smooth",
          block:"end"
        })
       })
   },[messages?.length,isLoading])


  return (
    <div className='flex-1 overflow-y-auto px-4 md:px-8 py-6 space-y-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'>
      
      {messages.length==0 || !selectedConversation ?(
        <div className="h-full flex flex-col items-center justify-center gap-4 text-center">
           <div className='relative flex flex-col items-center gap-2'>
               <div className='mb-3 flex h-14 w-14 items-center justify-center rounded-2xl border border-orange-500/25 bg-gradient-to-br from-red-500/20 to-orange-500/10 shadow-[0_16px_40px_rgba(249,115,22,.10)]'>
                 <span className='text-[21px] font-black tracking-[-0.08em] text-transparent bg-clip-text bg-gradient-to-br from-red-400 to-orange-300'>F10</span>
               </div>
               <h1 className='text-[22px] font-semibold text-slate-100 tracking-tight'>Fable 10.0</h1>
               <p className='text-[16px] font-semibold text-slate-300 tracking-tight'>What will we create today?</p>
               <p className='text-[13px] text-slate-500 max-w-[320px] leading-relaxed'>Turn ideas into code, documents, presentations, and clear answers.</p>
           </div>
           <div className='flex flex-wrap justify-center gap-2 mt-1'>
            {["Write a Netflix clone", "Explain Redis", "Build a dashboard"].map((s)=>(
              <button className='text-[12px] text-slate-400 bg-white/[0.035] border border-white/[0.07] px-4 py-2 rounded-xl hover:border-orange-500/20 hover:bg-orange-500/[0.08] hover:text-orange-100 transition-all duration-150 cursor-pointer'>
                {s}
              </button>
            ))}
           </div>
        </div>
      ):
      <div className='space-y-5'>

        {messages?.map((msg,i)=>(
            <div>
               <MessageBubble role={msg?.role} content={msg?.content} images={msg.images || []} /> 
            </div>
        ))}

        {isLoading && <LoadingAnimation/>}

        
      </div>
      }
      <div ref={bottemRef}/>
    </div>
  )
}

export default MessageList
