import Image from 'next/image';
export default function Photo({index,alt,className='',priority=false}:{index:number;alt:string;className?:string;priority?:boolean}){return <div className={`photo ${className}`}><Image src={`/images/shared/property-${index}.jpg`} alt={alt} fill sizes="(max-width:768px) 100vw, 50vw" priority={priority}/></div>}
