type CertificationLogoProps = {
  mark:{label:string;image:string;width:number;height:number;viewBox:string};
  className?:string;
};

/** Fit the visible artwork, excluding transparent padding, without changing the source logo. */
export default function CertificationLogo({mark,className}:CertificationLogoProps) {
  return <svg className={className} viewBox={mark.viewBox} preserveAspectRatio="xMidYMid meet" role="img" aria-label={`${mark.label} logo`}>
    <image href={`/certificates/marks/${mark.image}`} x="0" y="0" width={mark.width} height={mark.height}/>
  </svg>;
}
