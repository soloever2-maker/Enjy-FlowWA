'use client'
import Image from 'next/image'
import {useEffect,useState} from 'react'
import {useLang} from '@/lib/lang-context'
import {Daisy} from './FloatingBotanicals'
import styles from './Practice.module.css'

const photos = [
 ['gentle-yoga-mobility-1795109758379','Gentle Yoga & Mobility','يوجا هادئة ومرونة','gentle-yoga'],
 ['power-mat-pilates-1795109712916','Power Mat Pilates','بيلاتس على المات','mat-pilates'],
 ['aqua-aerobics-1795109661419','Aqua Aerobics','تمارين مائية','aqua-aerobics'],
]
function Pose({index}:{index:number}){
 const poses=[
  'M30 21Q19 21 17 35L9 41M34 21Q45 21 47 35L55 41M25 28L25 40Q4 35 7 46Q9 52 43 53M39 28V40Q60 35 57 45Q56 50 21 53M24 40L40 48M40 40L27 46',
  'M28 21Q19 23 13 31L5 39M36 21Q45 23 51 31L59 39M25 26L23 38H41L39 26M23 38L12 39L9 55H3M41 38L55 55H61',
  'M3 37Q10 32 17 37T31 37T45 37T61 37M3 46Q10 41 17 46T31 46T45 46T61 46M29 22Q16 25 6 13M35 22Q48 25 58 13M25 26V35M39 26V35'
 ]
 return <svg width="60" height="60" viewBox="0 0 64 64" fill="none" stroke="#955039" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="mx-auto mb-2"><circle cx="32" cy="12" r="6"/><path d={poses[index]}/></svg>
}
function Photo({item,ar,index}:{item:string[],ar:boolean,index:number}){
 const [fallback,setFallback]=useState(false)
 const [file,en,arabic,local]=item
 return <figure>
   <Image width={640} height={480} sizes="(max-width:700px) 75vw,30vw" alt=""
    src={fallback?'/classes/'+local+'.jpg':'https://vofputaakaqijednnksf.supabase.co/storage/v1/object/public/media/class-images/'+file+'.jpg'}
    onError={()=>setFallback(true)}/>
   <figcaption><Pose index={index}/>{ar?arabic:en}</figcaption>
 </figure>
}
export default function Practice(){
 const ar=useLang().lang==='ar'
 const [step,setStep]=useState(-1)
 const active=step>=0 && step<9
 const phase=active?step%3:-1
 useEffect(()=>{
   if(!active)return
   const timer=setTimeout(()=>setStep(step+1),[4000,2000,4000][phase])
   const stop=()=>{if(document.hidden)setStep(-1)}
   document.addEventListener('visibilitychange',stop)
   return ()=>{clearTimeout(timer);document.removeEventListener('visibilitychange',stop)}
 },[active,step,phase])
 return <>
 <section className={styles.pause} aria-label={ar?'تمرين التنفس':'Breathing exercise'}>
   <div className={styles.flower} data-phase={phase} aria-hidden="true">
    <Daisy color="currentColor"/>
   </div>
   <div>
    <p className="eyebrow">{ar?'٣ دورات · ٣٠ ثانية':'3 rounds · 30 seconds'}</p>
    <h2 className="font-display" aria-live="polite">{active?(ar?['شهيق','ثبات','زفير']:['Breathe in','Hold','Breathe out'])[phase]:step===9?(ar?'عودي لنَفَسك الطبيعي':'Back to your own rhythm'):(ar?'لحظة لنفسك':'A moment for yourself')}</h2>
    <button onClick={()=>setStep(active?-1:0)}>{active?(ar?'إنهاء':'Stop'):step===9?(ar?'مرة أخرى':'Repeat'):(ar?'ابدئي التمرين':'Begin breathing')}</button>
   </div>
 </section>
 <section className={styles.gallery}>
   <svg className={styles.branch} viewBox="0 0 420 72" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
    {[0,1].map(i=><path key={i} transform={i?'translate(420 0) scale(-1 1)':undefined} pathLength="1" d="M4 40Q59 17 112 38T186 36 M77 30Q55 2 31 11Q44 33 77 30 M117 40Q94 65 67 58Q82 39 117 40 M157 45Q126 32 127 10Q153 18 157 45"/>)}
    {[0,60,120,180,240,300].map(r=><ellipse key={r} cx="210" cy="24" rx="5" ry="10" transform={'rotate('+r+' 210 36)'}/>)}
   </svg>
   <h2 className="font-display">{ar?'من حصصنا':'Inside our classes'}</h2>
   <div className={styles.strip}>{photos.map((item,i)=><Photo index={i} key={item[0]} item={item} ar={ar}/>)}</div>
   <a href="/classes">{ar?'كل الحصص والمواعيد':'Explore classes & times'} ↗</a>
 </section>
 </>
}