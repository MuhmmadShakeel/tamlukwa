export default function SectionHeading({title,text}:{title:string;text?:string}){return <div className="mb-10 max-w-2xl"><h2>{title}</h2>{text&&<p className="mt-5">{text}</p>}</div>}
