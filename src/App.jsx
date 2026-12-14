import React,{useState} from 'react';
import {Sparkles,Globe,Smartphone,Gamepad2,Code2,Settings,FolderOpen,LayoutDashboard,Menu,ArrowUpRight,WandSparkles,Send,Bot,User,LoaderCircle,Trash2} from 'lucide-react';

const nav=[['Overview',LayoutDashboard],['Astro AI',Sparkles],['Website Studio',Globe],['App Studio',Smartphone],['Game Studio',Gamepad2],['Code Studio',Code2],['My Projects',FolderOpen],['Settings',Settings]];
const studios=[['Website Studio','Build responsive websites.',Globe],['App Studio','Plan mobile app experiences.',Smartphone],['Game Studio','Start 2D and 3D game projects.',Gamepad2],['Code Studio','Write and preview code.',Code2]];
const SUPABASE_URL='https://pnbverywwvzqgpgdlnml.supabase.co';
const SUPABASE_PUBLISHABLE_KEY='sb_publishable_555DCj65LeoPVTPwylxY1g_VNwAYAxy';

export default function App(){
  const [page,setPage]=useState('Overview');
  const [menu,setMenu]=useState(false);
  const [code,setCode]=useState('<h1>Hello, AstroNova!</h1><p>Your next big idea starts here.</p>');
  const [messages,setMessages]=useState([{role:'assistant',content:'Hello! I am Astro AI, your creative assistant. I can help you plan projects, understand code, and work through ideas. What would you like to create?'}]);
  const [draft,setDraft]=useState('');
  const [sending,setSending]=useState(false);
  const [chatError,setChatError]=useState('');

  async function sendMessage(){
    const text=draft.trim();
    if(!text||sending)return;
    const next=[...messages,{role:'user',content:text}];
    setMessages(next);
    setDraft('');
    setChatError('');
    setSending(true);
    try{
      const response=await fetch(SUPABASE_URL+'/functions/v1/astro-chat',{
        method:'POST',
        headers:{
          'Content-Type':'application/json',
          'apikey':SUPABASE_PUBLISHABLE_KEY,
          'Authorization':'Bearer '+SUPABASE_PUBLISHABLE_KEY
        },
        body:JSON.stringify({messages:next.slice(-12).map(({role,content})=>({role,content}))})
      });
      const data=await response.json().catch(()=>({}));
      if(!response.ok)throw new Error(data.error||'Astro AI could not respond. Please try again later.');
      if(typeof data.reply!=='string')throw new Error('Astro AI returned an empty reply. Please try again.');
      setMessages(current=>[...current,{role:'assistant',content:data.reply}]);
    }catch(error){
      setChatError(error.message||'Connection failed. Check your internet and try again.');
    }finally{
      setSending(false);
    }
  }

  return <div className="shell">
    <aside className={menu?'sidebar open':'sidebar'}>
      <div className="brand"><span className="mark"><Sparkles/></span><b>ASTRONOVA<small>STUDIO</small></b></div>
      <label>WORKSPACE</label>
      {nav.map(([n,I])=><button className={page===n?'nav active':'nav'} key={n} onClick={()=>{setPage(n);setMenu(false)}}><I size={18}/>{n}</button>)}
      <div className="sideNote">✦<b>Your ideas have a universe.</b><p>Build something brilliant, one step at a time.</p></div>
    </aside>
    <main>
      <header><button className="hamb" onClick={()=>setMenu(!menu)}><Menu/></button><span>Workspace　/　{page}</span><small>● Studio preview</small></header>
      <section>
        <div className="hero"><div><label>✦ YOUR CREATIVE WORKSPACE</label><h1>{page==='Overview'?'Build beyond the ordinary.':page}</h1><p>Your space to create websites, apps, games and code with AstroNova.</p></div><div className="orb"><Sparkles size={35}/></div></div>
        {page==='Overview'&&<><div className="section"><div><h2>Choose your studio</h2><p>Pick a workspace and start creating.</p></div><small>4 STUDIOS</small></div><div className="grid">{studios.map(([n,d,I],i)=><button className="studio" key={n} onClick={()=>setPage(n)}><span className={'tile t'+i}><I/></span><ArrowUpRight className="arrow"/><h3>{n}</h3><p>{d}</p><b>Open studio　→</b></button>)}</div><div className="ai"><span className="tile"><WandSparkles/></span><div><label>ASTRO AI</label><h2>Your AI creative companion</h2><p>Ask questions, plan ideas, explain code and debug problems.</p><small>Connected to your private Supabase Edge Function.</small></div><button onClick={()=>setPage('Astro AI')}>Open Astro AI ↗</button></div></>}
        {page==='Astro AI'&&<div className="panel astro-chat">
          <div className="chat-heading"><span className="tile"><Bot/></span><div><h2>Astro AI</h2><p>Your creative assistant · OpenRouter free model</p></div><button className="chat-clear" onClick={()=>{setMessages([{role:'assistant',content:'Hello! I am Astro AI, your creative assistant. What would you like to create?'}]);setChatError('')}} title="Clear conversation"><Trash2 size={17}/></button></div>
          <div className="chat-messages" aria-live="polite">{messages.map((m,i)=><div className={'chat-message '+m.role} key={i}><span className="chat-avatar">{m.role==='assistant'?<Bot size={17}/>:<User size={17}/>}</span><div className="chat-bubble">{m.content}</div></div>)}{sending&&<div className="chat-message assistant"><span className="chat-avatar"><Bot size={17}/></span><div className="chat-bubble typing"><LoaderCircle size={16}/> Astro AI is thinking…</div></div>}</div>
          {chatError&&<p className="chat-error" role="alert">{chatError}</p>}
          <div className="chat-composer"><textarea value={draft} maxLength={4000} rows={2} placeholder="Message Astro AI…" onChange={e=>setDraft(e.target.value)} onKeyDown={e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();sendMessage()}}}/><button onClick={sendMessage} disabled={!draft.trim()||sending} aria-label="Send message"><Send size={18}/></button></div>
          <small className="chat-note">Avoid sharing passwords, API keys, or private information. AI responses can sometimes be incorrect.</small>
        </div>}
        {page==='Code Studio'&&<div className="panel"><h2>Quick HTML preview</h2><textarea value={code} onChange={e=>setCode(e.target.value)}/><h3>LIVE PREVIEW</h3><iframe title="HTML preview" sandbox="" srcDoc={code}/></div>}
        {page==='Settings'&&<div className="panel"><h2>Settings</h2><p>AstroNova's AI connection is managed securely by Supabase. Your OpenRouter key stays in server-side secrets and is never stored in this app.</p><p><b>AI provider:</b> OpenRouter</p><p><b>Model routing:</b> openrouter/free</p><p><b>Backend:</b> Connected to Supabase Edge Functions</p><p><b>API key:</b> Stored server-side</p></div>}
        {!['Overview','Code Studio','Astro AI','Settings'].includes(page)&&<div className="panel"><h2>{page} workspace</h2><p>This is an early foundation. Its full creation tools and project saving still need to be implemented.</p><button onClick={()=>setPage('Overview')}>Return to overview</button></div>}
        <footer>ASTRONOVA STUDIO <span>Independent creative workspace · Early build</span></footer>
      </section>
    </main>
  </div>;
}
