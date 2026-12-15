import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import CtaBanner, { mag, magOff, moveCard } from '../components/CtaBanner';
import { postContact } from '../lib/api';

const PROJECT_TYPES = [
  'Website',
  'Mobile app',
  'AI chatbot',
  'Computer vision',
  'Automation',
  'Data analytics',
  'Not sure yet',
];

export default function Contact() {
  const [nameVal, setNameVal] = useState('');
  const [emailVal, setEmailVal] = useState('');
  const [msgVal, setMsgVal] = useState('');
  const [types, setTypes] = useState([]);
  const [err, setErr] = useState({});
  const [sent, setSent] = useState(false);
  const [open, setOpen] = useState(-1);

  const tog = (i) => () => {
    setTypes((prev) => (prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i]));
  };

  const notSent = !sent;
  const name = nameVal.trim() || 'friend';
  const hasName = !!err.name;
  const hasEmail = !!err.email;
  const hasMsg = !!err.msg;
  const errName = err.name || '';
  const errEmail = err.email || '';
  const errMsg = err.msg || '';

  const setName = (e) => setNameVal(e.target.value);
  const setEmail = (e) => setEmailVal(e.target.value);
  const setMsg = (e) => setMsgVal(e.target.value);

  const submit = async (e) => {
    e.preventDefault();
    const errs = {};
    if (!nameVal.trim()) errs.name = 'Please tell us your name.';
    if (!/^\S+@\S+\.\S+$/.test(emailVal.trim())) errs.email = 'Enter a valid email address.';
    if (msgVal.trim().length < 10) errs.msg = 'Tell us a little more (10+ characters).';
    if (Object.keys(errs).length > 0) {
      setErr(errs);
      setSent(false);
      return;
    }
    setErr({});
    try {
      const selectedTypes = types.map((i) => PROJECT_TYPES[i]).filter(Boolean);
      const res = await postContact({
        name: nameVal.trim(),
        email: emailVal.trim(),
        types: selectedTypes,
        message: msgVal.trim(),
      });
      if (res.ok && res.data?.ok) {
        setSent(true);
      } else if (res.data?.errors) {
        setErr(res.data.errors);
        setSent(false);
      } else {
        setErr({ msg: res.data?.detail || 'Something went wrong. Please try again.' });
        setSent(false);
      }
    } catch (_) {
      setErr({ msg: 'Could not reach the server. Please try again.' });
      setSent(false);
    }
  };

  const again = () => {
    setSent(false);
    setErr({});
    setNameVal('');
    setEmailVal('');
    setMsgVal('');
    setTypes([]);
  };

  const [tt0, tt1, tt2, tt3, tt4, tt5, tt6] = [0, 1, 2, 3, 4, 5, 6].map(tog);
  const [tp0, tp1, tp2, tp3, tp4, tp5, tp6] = [0, 1, 2, 3, 4, 5, 6].map((i) => (types.includes(i) ? 'true' : 'false'));

  const [q0, q1, q2, q3] = [0, 1, 2, 3].map((i) => () => setOpen((prev) => (prev === i ? -1 : i)));
  const [e0, e1, e2, e3] = [0, 1, 2, 3].map((i) => (open === i ? 'true' : 'false'));
  const [f0, f1, f2, f3] = [0, 1, 2, 3].map((i) => open === i);

  return (
    <Layout>
      <header onMouseMove={moveCard} style={{"position":"relative","overflow":"hidden","borderBottom":"1px solid #12121f"}}><div aria-hidden="true" style={{"position":"absolute","inset":"0","pointerEvents":"none","backgroundImage":"radial-gradient(circle,rgba(255,255,255,.9) 1px,transparent 1.6px)","backgroundSize":"30px 30px","WebkitmaskImage":"radial-gradient(260px circle at var(--mx,50%) var(--my,40%),#000,transparent)","maskImage":"radial-gradient(260px circle at var(--mx,50%) var(--my,40%),#000,transparent)"}}></div><svg aria-hidden="true" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMin slice" style={{"position":"absolute","top":"0","left":"0","width":"100%","height":"100%","pointerEvents":"none"}}>
<defs><linearGradient id="bg1" x1="0" y1="0" x2="1" y2="0"><stop offset="0" style={{"stopColor":"var(--c1)"}}></stop><stop offset=".35" style={{"stopColor":"var(--c3)"}}></stop><stop offset=".7" style={{"stopColor":"var(--c4)"}}></stop><stop offset="1" style={{"stopColor":"var(--c6)"}}></stop></linearGradient></defs>
<g fill="none" stroke="url(#bg1)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
<g opacity=".2"><path d="M0 220H260L340 300H620"></path><path d="M1440 140H1180L1100 60H900"></path><path d="M0 640H180L260 720H520"></path><path d="M1440 560H1260L1180 640H980"></path></g>
<path className="sig" pathLength="100" strokeWidth="4" d="M0 220H260L340 300H620"></path><path className="sig" pathLength="100" strokeWidth="4" style={{"animationDelay":"-1.5s"}} d="M1440 140H1180L1100 60H900"></path>
<path className="sig" pathLength="100" strokeWidth="4" style={{"animationDelay":"-3s"}} d="M0 640H180L260 720H520"></path><path className="sig" pathLength="100" strokeWidth="4" style={{"animationDelay":"-4s"}} d="M1440 560H1260L1180 640H980"></path>
<circle className="dot" cx="634" cy="300" r="7" style={{"fill":"var(--c3)"}} stroke="none"></circle><circle className="dot" cx="886" cy="60" r="7" style={{"fill":"var(--c6)","animationDelay":"-.8s"}} stroke="none"></circle>
<circle className="dot" cx="534" cy="720" r="7" style={{"fill":"var(--c4)","animationDelay":"-1.6s"}} stroke="none"></circle><circle className="dot" cx="966" cy="640" r="7" style={{"fill":"var(--c1)","animationDelay":"-.4s"}} stroke="none"></circle></g></svg><div style={{"position":"relative","maxWidth":"1280px","margin":"0 auto","padding":"96px 32px 80px","boxSizing":"border-box"}}><p style={{"margin":"0 0 12px","color":"var(--c1)","fontSize":"14px","fontWeight":"600","letterSpacing":".2em"}}>CONTACT</p><h1 className="glitch" data-text="Let's build it." style={{"margin":"0 0 24px","maxWidth":"980px","fontFamily":"'Space Grotesk',sans-serif","fontWeight":"700","fontSize":"clamp(44px,7.5vw,112px)","lineHeight":"1.02","letterSpacing":"-.03em"}}>Let's <span className="shine">build it.</span></h1><p style={{"margin":"0","maxWidth":"620px","color":"#A7A9BE","fontSize":"20px","lineHeight":"1.6"}}>Tell us about your idea. Big, small or half-formed, we are into it.</p></div></header><section style={{"maxWidth":"1280px","margin":"0 auto","padding":"72px 32px 40px","boxSizing":"border-box","display":"flex","flexWrap":"wrap","gap":"32px","alignItems":"flex-start"}}>
<aside style={{"flex":"1 1 300px","minWidth":"0","display":"flex","flexDirection":"column","gap":"20px"}}>
<div className="tl" style={{"padding":"28px","borderRadius":"24px","background":"#0b0b16","border":"1px solid #23233a"}}><p style={{"margin":"0 0 6px","color":"var(--c1)","fontSize":"13px","fontWeight":"600","letterSpacing":".14em"}}>EMAIL</p><p style={{"margin":"0","fontFamily":"'Space Grotesk',sans-serif","fontSize":"22px"}}><a href="mailto:info.genz319@gmail.com">info.genz319@gmail.com</a></p></div>
<div className="tl" style={{"padding":"28px","borderRadius":"24px","background":"#0b0b16","border":"1px solid #23233a"}}><p style={{"margin":"0 0 6px","color":"var(--c3)","fontSize":"13px","fontWeight":"600","letterSpacing":".14em"}}>WHATSAPP</p><p style={{"margin":"0","fontFamily":"'Space Grotesk',sans-serif","fontSize":"22px"}}><a href="https://wa.me/923127413847" target="_blank" rel="noopener noreferrer">0312 7413847</a></p></div>
<div className="tl" style={{"padding":"28px","borderRadius":"24px","background":"#0b0b16","border":"1px solid #23233a"}}><p style={{"margin":"0 0 6px","color":"var(--c6)","fontSize":"13px","fontWeight":"600","letterSpacing":".14em"}}>BASED IN</p><p style={{"margin":"0","fontFamily":"'Space Grotesk',sans-serif","fontSize":"22px"}}>[YOUR CITY]</p></div>
</aside>
<div style={{"flex":"2 1 520px","minWidth":"0","borderRadius":"28px","background":"#0b0b16","border":"1px solid #23233a","padding":"36px","boxSizing":"border-box"}}>
{notSent && (
<form onSubmit={submit} noValidate="" style={{"display":"flex","flexDirection":"column","gap":"24px"}}>
<div><label htmlFor="nm" style={{"display":"block","marginBottom":"8px","fontWeight":"600","fontSize":"15px"}}>Your name</label><input id="nm" className="fld" type="text" placeholder="What should we call you?" onChange={setName} autoComplete="name" />{hasName && (<p role="alert" style={{"margin":"8px 0 0","color":"var(--c3)","fontSize":"14px"}}>{errName}</p>)}</div>
<div><label htmlFor="em" style={{"display":"block","marginBottom":"8px","fontWeight":"600","fontSize":"15px"}}>Email</label><input id="em" className="fld" type="email" placeholder="you@example.com" onChange={setEmail} autoComplete="email" />{hasEmail && (<p role="alert" style={{"margin":"8px 0 0","color":"var(--c3)","fontSize":"14px"}}>{errEmail}</p>)}</div>
<div><span style={{"display":"block","marginBottom":"12px","fontWeight":"600","fontSize":"15px"}}>What are you building?</span><div role="group" aria-label="Project types" style={{"display":"flex","flexWrap":"wrap","gap":"10px"}}><button type="button" className="chip" onClick={tt0} aria-pressed={tp0} style={{"padding":"12px 20px","borderRadius":"999px","background":"#0b0b16","border":"1.5px solid #23233a","fontWeight":"500","fontSize":"15px"}}>Website</button><button type="button" className="chip" onClick={tt1} aria-pressed={tp1} style={{"padding":"12px 20px","borderRadius":"999px","background":"#0b0b16","border":"1.5px solid #23233a","fontWeight":"500","fontSize":"15px"}}>Mobile app</button><button type="button" className="chip" onClick={tt2} aria-pressed={tp2} style={{"padding":"12px 20px","borderRadius":"999px","background":"#0b0b16","border":"1.5px solid #23233a","fontWeight":"500","fontSize":"15px"}}>AI / Chatbot</button><button type="button" className="chip" onClick={tt3} aria-pressed={tp3} style={{"padding":"12px 20px","borderRadius":"999px","background":"#0b0b16","border":"1.5px solid #23233a","fontWeight":"500","fontSize":"15px"}}>Computer vision</button><button type="button" className="chip" onClick={tt6} aria-pressed={tp6} style={{"padding":"12px 20px","borderRadius":"999px","background":"#0b0b16","border":"1.5px solid #23233a","fontWeight":"500","fontSize":"15px"}}>Data analytics</button><button type="button" className="chip" onClick={tt5} aria-pressed={tp5} style={{"padding":"12px 20px","borderRadius":"999px","background":"#0b0b16","border":"1.5px solid #23233a","fontWeight":"500","fontSize":"15px"}}>Not sure yet</button></div></div>
<div><label htmlFor="ms" style={{"display":"block","marginBottom":"8px","fontWeight":"600","fontSize":"15px"}}>Tell us your idea</label><textarea id="ms" className="fld" rows="5" placeholder="A sentence is enough to start." onChange={setMsg} style={{"resize":"vertical"}}></textarea>{hasMsg && (<p role="alert" style={{"margin":"8px 0 0","color":"var(--c3)","fontSize":"14px"}}>{errMsg}</p>)}</div>
<div><button type="submit" className="btn" onMouseMove={mag} onMouseLeave={magOff} style={{"padding":"16px 36px","borderRadius":"999px","border":"0","background":"var(--grad)","color":"#05050B","fontWeight":"600","fontSize":"16px"}}>Send it →</button></div>
</form>)}
{sent && (<div className="pop" style={{"display":"flex","flexDirection":"column","alignItems":"flex-start","gap":"16px","padding":"24px 0"}}>
<div style={{"width":"64px","height":"64px","borderRadius":"50%","background":"var(--grad)","display":"flex","alignItems":"center","justifyContent":"center"}}><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#05050B" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12l5 5 9-10"></path></svg></div>
<h2 style={{"margin":"0","fontFamily":"'Space Grotesk',sans-serif","fontSize":"34px"}}>Thanks, {name}!</h2><p style={{"margin":"0","color":"#A7A9BE","fontSize":"17px","lineHeight":"1.6","maxWidth":"480px"}}>We got your idea and we're excited to look at it. Expect a reply soon.</p>
<p style={{"margin":"0","color":"#8a8ca6","fontSize":"13px"}}>Design preview: connect this form to your email or WhatsApp before launch.</p>
<button className="btn" onClick={again} style={{"padding":"12px 24px","borderRadius":"999px","border":"1.5px solid #3a3a5c","background":"transparent","fontWeight":"600"}}>Send another idea</button></div>)}
</div></section>
<section style={{"maxWidth":"900px","margin":"0 auto","padding":"96px 32px 40px","boxSizing":"border-box"}}><div className="rv"><p style={{"margin":"0 0 12px","color":"var(--c6)","fontSize":"14px","fontWeight":"600","letterSpacing":".2em"}}>FAQ</p><h2 className="glitch" data-text="Quick answers." style={{"margin":"0 0 32px","maxWidth":"820px","fontFamily":"'Space Grotesk',sans-serif","fontWeight":"700","fontSize":"clamp(32px,4vw,52px)","lineHeight":"1.1","letterSpacing":"-.02em"}}>Quick answers.</h2></div><div style={{"display":"flex","flexDirection":"column","gap":"14px"}}><div><button className="fq" onClick={q0} aria-expanded={e0} style={{"width":"100%","display":"flex","alignItems":"center","justifyContent":"space-between","gap":"16px","textAlign":"left","padding":"22px 24px","borderRadius":"18px","background":"#0b0b16","border":"1.5px solid #23233a","fontFamily":"'Space Grotesk',sans-serif","fontWeight":"700","fontSize":"19px"}}><span>How do I start a project?</span><svg className="pl" width="22" height="22" viewBox="0 0 24 24" fill="none" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true" style={{"stroke":"var(--c6)","flex":"none"}}><path d="M12 5v14M5 12h14"></path></svg></button>{f0 && (<p style={{"margin":"0","padding":"18px 24px 6px","color":"#A7A9BE","fontSize":"16px","lineHeight":"1.6"}}>Send us your idea with the form above. We reply with a few questions, then a clear plan and next steps.</p>)}</div><div><button className="fq" onClick={q1} aria-expanded={e1} style={{"width":"100%","display":"flex","alignItems":"center","justifyContent":"space-between","gap":"16px","textAlign":"left","padding":"22px 24px","borderRadius":"18px","background":"#0b0b16","border":"1.5px solid #23233a","fontFamily":"'Space Grotesk',sans-serif","fontWeight":"700","fontSize":"19px"}}><span>What do I need before I contact you?</span><svg className="pl" width="22" height="22" viewBox="0 0 24 24" fill="none" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true" style={{"stroke":"var(--c6)","flex":"none"}}><path d="M12 5v14M5 12h14"></path></svg></button>{f1 && (<p style={{"margin":"0","padding":"18px 24px 6px","color":"#A7A9BE","fontSize":"16px","lineHeight":"1.6"}}>Just an idea. A rough sentence is enough, we help shape the rest.</p>)}</div><div><button className="fq" onClick={q2} aria-expanded={e2} style={{"width":"100%","display":"flex","alignItems":"center","justifyContent":"space-between","gap":"16px","textAlign":"left","padding":"22px 24px","borderRadius":"18px","background":"#0b0b16","border":"1.5px solid #23233a","fontFamily":"'Space Grotesk',sans-serif","fontWeight":"700","fontSize":"19px"}}><span>Do you only work on AI?</span><svg className="pl" width="22" height="22" viewBox="0 0 24 24" fill="none" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true" style={{"stroke":"var(--c6)","flex":"none"}}><path d="M12 5v14M5 12h14"></path></svg></button>{f2 && (<p style={{"margin":"0","padding":"18px 24px 6px","color":"#A7A9BE","fontSize":"16px","lineHeight":"1.6"}}>No. We build websites, mobile apps, computer vision, data analytics and automation, and AI is one part of that.</p>)}</div><div><button className="fq" onClick={q3} aria-expanded={e3} style={{"width":"100%","display":"flex","alignItems":"center","justifyContent":"space-between","gap":"16px","textAlign":"left","padding":"22px 24px","borderRadius":"18px","background":"#0b0b16","border":"1.5px solid #23233a","fontFamily":"'Space Grotesk',sans-serif","fontWeight":"700","fontSize":"19px"}}><span>Can you improve something I already built?</span><svg className="pl" width="22" height="22" viewBox="0 0 24 24" fill="none" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true" style={{"stroke":"var(--c6)","flex":"none"}}><path d="M12 5v14M5 12h14"></path></svg></button>{f3 && (<p style={{"margin":"0","padding":"18px 24px 6px","color":"#A7A9BE","fontSize":"16px","lineHeight":"1.6"}}>Yes. Share what you have and what is not working, and we will suggest the best way forward.</p>)}</div></div></section>

      <CtaBanner />
    </Layout>
  );
}
