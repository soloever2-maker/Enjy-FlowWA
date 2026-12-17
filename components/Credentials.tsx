'use client'
import {useRef} from 'react'
import Image from 'next/image'
import {Award,X} from 'lucide-react'
import {useLang} from '@/lib/lang-context'

type Certificate = {src:string;en:string;ar:string;issuer:string}
const certificates: Certificate[] = []

function DocumentCard({item}:{item:Certificate}){
 const dialog=useRef<HTMLDialogElement>(null)
 const {lang}=useLang()
 const title=item[lang]
 return <div>
   <button className="w-full text-start" onClick={()=>dialog.current?.showModal()}>
    <Image src={item.src} alt="" width={500} height={360} className="w-full h-52 object-contain bg-white p-3"/>
    <strong className="block mt-3">{title}</strong>{item.issuer}
   </button>
   <dialog ref={dialog} aria-label={title} className="m-auto bg-cream p-4 w-[94vw] max-w-5xl backdrop:bg-black/70">
    <div className="flex items-center justify-between mb-3">
     <a href={item.src} target="_blank" rel="noopener noreferrer" className="underline">{title} ↗</a>
     <button className="p-3" aria-label={lang==='ar'?'إغلاق':'Close'} onClick={()=>dialog.current?.close()}><X/></button>
    </div>
    <Image src={item.src} alt={title} width={1600} height={1200} unoptimized className="w-full h-auto max-h-[72svh] object-contain"/>
   </dialog>
 </div>
}

export default function Credentials({compact=false}:{compact?:boolean}){
 const {lang,t}=useLang()
 const ar=lang==='ar'
 return <>
   <div className="flex items-center gap-3 my-6 bg-sage-deep text-cream px-5 py-4 text-lg font-medium">
    <Award className="shrink-0" size={32} aria-hidden="true"/>{t('about.point.1')}
   </div>
   {compact && certificates.length>0 && <a href="/about#certificates">{ar?'عرض الشهادات':'View certificates'} ↗</a>}
 </>
}

export function CertificateGallery(){
 const {lang}=useLang()
 if(!certificates.length)return null
 return <section id="certificates" className="bg-cream px-6 pb-16 max-w-7xl mx-auto">
  <h2 className="font-display text-4xl text-center mb-10">{lang==='ar'?'شهادات إنجي':'Enjy’s certifications'}</h2>
  <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
   {certificates.map(item=><DocumentCard key={item.src} item={item}/>)}
  </div>
 </section>
}