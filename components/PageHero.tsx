'use client'

// Photo opener for inner pages — same look as the Retreats opener:
// full-bleed photo, soft shade, page title in ivory.
import Image from 'next/image'
import { useLang } from '@/lib/lang-context'
import Mark from './Mark'

export default function PageHero({
  image,
  titleKey,
  position = 'center 40%',
}: {
  image: string
  titleKey: Parameters<ReturnType<typeof useLang>['t']>[0]
  position?: string
}) {
  const { t } = useLang()
  const {lang}=useLang()
  const ar=lang==='ar'
  const target=titleKey==='nav.store'?'store':titleKey==='nav.about'?'about':'contact'
  return <header className="chapter">
    <div><Mark i={0}/><h1 className="font-display">{t(titleKey)}</h1>
    <a href={'#'+target}>{target==='store'?(ar?'قريبًا في المتجر':'Coming soon'):target==='about'?(ar?'قصة إنجي':'Enjy’s story'):(ar?'طرق التواصل':'Get in touch')} ↓</a>
    {target!=='store' && <a href={target==='about'?'#studio':'#faq'}>{target==='about'?(ar?'الاستوديو':'Studio'):(ar?'أسئلة شائعة':'FAQ')} ↓</a>}</div>
    <Image src={image} width={1050} height={660} priority sizes="(min-width:800px) 55vw,100vw" alt="" style={{objectPosition:position}}/>
  </header>
}