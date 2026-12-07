import { Maze } from "./Maze";

/* First-visit entry sequence. A tiny script decides before first paint; CSS alone plays and
   removes it, so it can never trap a visitor. Append ?intro to the URL to replay it. */
const boot = `(function(){try{
var d=document.documentElement,replay=/[?&]intro\\b/.test(location.search);
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
if(!replay&&localStorage.getItem('ln-intro'))return;
localStorage.setItem('ln-intro','1');
d.classList.add('intro');
var skip=function(){d.classList.add('intro-skip')};
['pointerdown','keydown','wheel','touchmove'].forEach(function(e){addEventListener(e,skip,{once:true,passive:true})});
setTimeout(function(){d.classList.remove('intro','intro-skip')},6000);
}catch(e){}})();`;

export function IntroScript() {
  return <script dangerouslySetInnerHTML={{ __html: boot }} />;
}

export function Intro() {
  return (
    <div className="intro-veil" aria-hidden="true">
      <div className="intro-in">
        <Maze id="intro-g" className="intro-maze" stops={["#6fa8dd", "#ffffff", "#2fc2b8"]} width={20} />
        <img src="/word-t.png" alt="" width="230" height="69" />
        <span className="intro-line" />
      </div>
    </div>
  );
}
