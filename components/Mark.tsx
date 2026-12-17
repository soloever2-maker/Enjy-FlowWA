export default function Mark({i}:{i:number}){
 return <svg aria-hidden="true" width="52" height="52" viewBox="0 0 60 60" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
 {i===0?<>{Array.from({length:6},(_,n)=><ellipse key={n} cx="30" cy="17" rx="7" ry="12" transform={'rotate('+n*60+' 30 30)'}/>)}<circle cx="30" cy="30" r="4" fill="currentColor"/></>:<path d={i===1?'M11 15H49V49H11Z M11 24H49 M20 9V19 M40 9V19 M20 35L27 41L40 29':'M5 37Q17 28 30 37T55 37 M5 46Q17 37 30 46T55 46 M15 32A15 15 0 0 1 45 32 M30 6V11 M9 13L13 17 M51 13L47 17'}/>}
 </svg>
}