import { MessageSquare } from 'lucide-react'
import React from 'react'
import { useSelector } from 'react-redux'

function Nav() {
const {selectedConversation}=useSelector(state=>state.conversation)
const {messages}=useSelector(state=>state.message)
  return (
<>
    {selectedConversation &&   <div className='h-16 flex items-center gap-3 px-5 border-b border-white/[0.06] bg-[#090909]/85 backdrop-blur-xl'>
      <div className='flex items-center justify-center w-7 h-7 rounded-lg bg-orange-500/10 border border-orange-500/20'>
        <MessageSquare size={13} className="text-orange-400"/>
      </div>
      <div className='text-[14px] font-semibold text-slate-100 tracking-tight'>
{selectedConversation?.title || "New Chat"}
      </div>
      <div className='text-[10px] font-medium text-slate-600 bg-white/[0.04] border border-white/[0.06] px-2 py-0.5 rounded-full'>
        {messages?.length} Messages
      </div>
    </div>}
  </>
  )
}

export default Nav
