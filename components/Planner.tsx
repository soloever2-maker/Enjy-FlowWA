'use client'
import { useState } from 'react'
import { useLang } from '@/lib/lang-context'
import Classes from './Classes'
import SchedulePreview from './SchedulePreview'
import Mark from './Mark'

export default function Planner(){
 const [choice,choose]=useState('')
 const {lang,t}=useLang()
 const ar=lang==='ar'
 return <>
 <header className="studio-band">
 <Mark i={0}/><h1 className="font-display">{t('nav.classes')}</h1>
 <nav><a href="#classes">{ar?'اختاري الحصة':'Browse classes'}</a>
 <a href="#schedule" onClick={()=>choose('')}>{ar?'كل المواعيد':'Weekly schedule'}</a></nav>
 </header>
 <Classes select={choose}/>
 <SchedulePreview choice={choice} reset={()=>choose('')}/>
 </>
}