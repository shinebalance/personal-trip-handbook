import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, AudioWaveform, BookOpen, Check, Headphones, MapPin, Search } from 'lucide-react';
import Travel from './App';
import Hangul from './Hangul';
import TipDiagram from './TipDiagram';
import './handbook.css';

type Tip = { id: string; title: string; product: 'Logic Pro' | 'Nexus 5'; date: string; tags: string[]; summary: string; steps: string[]; example: string; note: string; source: string };
type Practice = Record<string, { done?: boolean; memo?: string }>;
const tips = Object.values(import.meta.glob<Tip>('./dtm/tips/*.json', { eager: true, import: 'default' })).sort((a,b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));
const tags = [...new Set(tips.flatMap(tip => tip.tags))].sort();
const storageKey = 'handbook-dtm-practice-v1';
function readPractice(): Practice {
  try { const value = JSON.parse(localStorage.getItem(storageKey) || '{}'); return value && typeof value === 'object' && !Array.isArray(value) ? value : {}; }
  catch { return {}; }
}
function getRoute() { return location.hash.replace(/^#\/?/, '').split('/'); }
function normalized(value: string) { return value.normalize('NFKC').toLowerCase(); }
const allProducts = ['すべて', 'Logic Pro', 'Nexus 5'];
function AppHeader({ section }: { section: 'home' | 'dtm' }) {
  return <header className="hb-header"><a className="hb-brand" href="#/"><span className="hb-logo"><BookOpen size={21}/></span>Personal Handbook</a><nav aria-label="メインメニュー"><a href="#/" aria-current={section === 'home' ? 'page' : undefined}>ホーム</a><a href="#/dtm" aria-current={section === 'dtm' ? 'page' : undefined}>DTM</a><a href="#/hangul">한글</a><a href="#/spots">旅行</a></nav></header>;
}
function Home() {
  return <div className="hb hb-home"><AppHeader section="home"/><main className="hb-main">
    <section className="hb-intro"><h1>Personal<br/>Handbook<span>.</span></h1><p>制作のヒントと、ことばの学び、旅のしおり。</p></section>
    <section className="hb-collections" aria-label="コンテンツ">
      <a className="hb-collection hb-music" href="#/dtm"><div className="hb-tile-top"><span className="hb-tile-icon"><AudioWaveform size={29}/></span><span>{tips.length} TIPS</span></div><div className="hb-wave" aria-hidden="true">{[18,44,31,74,53,22,85,110,68,37,57,97,64,35,73,46,92,59,29,49,17,64,34,20].map((height,i)=><i key={i} style={{height: height+'px'}}/>)}</div><div><h2>DTM Toolbox</h2><p>Logic Pro・Nexus 5の便利機能</p></div><span className="hb-tile-bottom">ライブラリを開く <ArrowRight size={19}/></span></a>
      <a className="hb-collection hb-travel" href="#/spots"><img src={import.meta.env.BASE_URL+'images/seoul-at-dusk.jpg'} alt="夕暮れのソウル"/><div className="hb-travel-content"><div className="hb-tile-top"><span className="hb-tile-icon"><MapPin size={26}/></span></div><div><h2>Seoul Notes</h2><p>ソウルの本屋、音楽、おいしいもの。</p></div><span className="hb-tile-bottom">旅行しおりを開く <ArrowRight size={19}/></span></div></a>
      <a className="hb-collection hb-hangul-tile" href="#/hangul"><div className="hb-tile-top"><span>LANGUAGE NOTES</span></div><div className="hb-hangul-glyph" lang="ko">한글</div><div><h2>Hangul Notes</h2><p>毎朝の1単語と母音の復習</p></div><span className="hb-tile-bottom">学習ノートを開く <ArrowRight size={19}/></span></a>
    </section>
    <section className="hb-latest"><div className="hb-section-head"><h2>最近追加したTips</h2><a href="#/dtm">すべて見る <ArrowRight size={15}/></a></div>{tips.slice(0,3).map(tip=><a className="hb-recent-row" key={tip.id} href={'#/dtm/'+tip.id}><span><small>{tip.product} · {tip.date}</small><strong>{tip.title}</strong></span><ArrowUpRight size={18}/></a>)}</section>
  </main><footer className="hb-footer">Personal Handbook · Seoul photo: <a href="https://commons.wikimedia.org/wiki/File:Seoul_at_Dusk.jpg" target="_blank" rel="noreferrer">Markrosenrosen</a> / <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noreferrer">CC BY-SA 3.0</a> (cropped)</footer></div>;
}
function Dtm({ id }: { id: string }) {
  const [query,setQuery] = useState('');
  const [product,setProduct] = useState('すべて');
  const [tag,setTag] = useState('すべて');
  const [status,setStatus] = useState('すべて');
  const [practice,setPractice] = useState<Practice>(readPractice);
  const [localAvailable,setLocalAvailable] = useState(true);
  const detail = tips.find(t=>t.id===id);
  useEffect(()=>{try { localStorage.setItem(storageKey,JSON.stringify(practice)); } catch { setLocalAvailable(false); }},[practice]);
  function update(id:string, patch:{done?:boolean; memo?:string}) { setPractice(old=>({...old,[id]:{...old[id],...patch}})); }
  const filtered = tips.filter(t=>(product==='すべて'||t.product===product)&&(tag==='すべて'||t.tags.includes(tag))&&(status==='すべて'||(status==='実践済み')===!!practice[t.id]?.done)&&normalized([t.title,t.product,t.summary,t.tags.join(' '),t.steps.join(' '),t.example,t.note,practice[t.id]?.memo||''].join(' ')).includes(normalized(query.trim())));
  return <div className="hb hb-dtm"><AppHeader section="dtm"/><main className="hb-main">
  <a className="hb-back" href={id?'#/dtm':'#/'}><ArrowLeft size={17}/>{id?'Tips一覧':'ホーム'}</a>
  {id ? detail ? <article className="hb-detail"><div className="hb-meta">{detail.product} <span>·</span> {detail.date}</div><h1>{detail.title}</h1><p className="hb-lead">{detail.summary}</p><div className="hb-tags">{detail.tags.map(t=><span key={t}>{t}</span>)}</div>
  <TipDiagram id={detail.id}/><section><h2>操作手順</h2><ol className="hb-steps">{detail.steps.map((step,i)=><li key={i}>{step}</li>)}</ol></section><section><h2>活用例</h2><p>{detail.example}</p><p className="hb-note">{detail.note}</p></section><a className="hb-source" href={detail.source} target="_blank" rel="noreferrer">公式マニュアル <ArrowUpRight size={16}/></a>
  <section className="hb-practice"><h2>実践メモ</h2><label className="hb-done"><input type="checkbox" checked={!!practice[detail.id]?.done} onChange={e=>update(detail.id,{done:e.target.checked})}/>実践済み</label><label htmlFor="practice-memo">試した設定・気づいたこと</label><textarea id="practice-memo" rows={5} value={practice[detail.id]?.memo||''} onChange={e=>update(detail.id,{memo:e.target.value})} placeholder="例：Holdを長めにすると自然に聞こえた"/><small>{localAvailable?'ステータス・メモはこのブラウザにのみ保存されます。':'このブラウザでは保存できません。'}</small></section>
  </article> : <p>該当するTipsが見つかりません。</p> : <>
    <div className="hb-dtm-heading"><div><div className="hb-meta"><Headphones size={17}/> PRODUCTION NOTES</div><h1>DTM Toolbox<span>.</span></h1><p>あとで試したい制作テクニックのライブラリ。</p></div><div className="hb-count"><strong>{tips.length}</strong><span>Tips</span></div></div>
    <div className="hb-filters"><label className="hb-search"><Search size={20}/><input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="機能名・用途・操作手順を検索" aria-label="Tips検索"/></label><div className="hb-filter-row"><div className="hb-products" role="group" aria-label="製品">{allProducts.map(p=><button key={p} aria-pressed={product===p} onClick={()=>setProduct(p)}>{p}</button>)}</div><label><span>タグ</span><select value={tag} onChange={e=>setTag(e.target.value)}><option>すべて</option>{tags.map(t=><option key={t}>{t}</option>)}</select></label><label><span>実践状況</span><select value={status} onChange={e=>setStatus(e.target.value)}>{['すべて','未実践','実践済み'].map(s=><option key={s}>{s}</option>)}</select></label></div></div>
    <div className="hb-result" aria-live="polite">{filtered.length} 件</div><div className="hb-tips">{filtered.map(t=><a key={t.id} href={'#/dtm/'+t.id} className="hb-tip"><div className="hb-card-meta"><span className={'hb-product '+(t.product==='Nexus 5'?'nexus':'')}>{t.product}</span><small>{t.date}</small><span className="hb-status">{practice[t.id]?.done?<><Check size={14}/>実践済み</>:'未実践'}</span></div><h2>{t.title}</h2><p>{t.summary}</p><div className="hb-card-end"><div className="hb-tags">{t.tags.map(tag=><span key={tag}>{tag}</span>)}</div><ArrowRight size={20}/></div></a>)}</div>
    {!filtered.length&&<div className="hb-empty"><p>条件に合うTipsがありません。</p><button onClick={()=>{setQuery('');setProduct('すべて');setTag('すべて');setStatus('すべて');}}>絞り込みを解除</button></div>}
    <p className="hb-local">ステータス・メモはブラウザ内に保存。操作手順は公式資料を参照し、実機未検証の設定例を含みます。</p>
  </>}
  </main><footer className="hb-footer">Personal Handbook / DTM Toolbox</footer></div>
}
export default function Handbook() {
  const [route,setRoute] = useState(getRoute);
  useEffect(()=>{const change=()=>setRoute(getRoute());window.addEventListener('hashchange',change);return()=>window.removeEventListener('hashchange',change);},[]);
  const [view,id=''] = route;
  const section = view==='dtm'?'dtm':view==='hangul'?'hangul':view===''?'home':'travel';
  useEffect(()=>{document.title=section==='dtm'?'DTM Toolbox — Personal Handbook':section==='hangul'?'Hangul Notes — Personal Handbook':section==='home'?'Personal Handbook':'Seoul Notes — 私の旅のしおり'; if(section!=='travel') document.documentElement.lang='ja';},[section]);
  useEffect(()=>{if(section!=='travel') window.scrollTo(0,0);},[section,id]);
  return section==='dtm'?<Dtm id={id}/>:section==='hangul'?<Hangul/>:section==='home'?<Home/>:<Travel/>;
}
