const productAliases:Record<string,string>={
  'lithium-ion-cell-epp-trays':'lithium-ion-battery-packaging',
  'insulated-food-delivery-boxes':'stackable-delivery-boxes',
};

export const canonicalProductSlug=(slug:string)=>productAliases[slug]||slug;
export const isCanonicalProduct=(slug:string)=>canonicalProductSlug(slug)===slug;
export const productHref=(slug:string)=>`/products/${canonicalProductSlug(slug)}/`;

/** Resolve historical internal URLs while retaining fragment/query information. */
export function canonicalHref(href:string) {
  const match=/^([^?#]*)(.*)$/.exec(href)!;
  const path=match[1].replace(/\/$/,'');
  if(path==='/resources/epp-grade-selection')return `/materials/epp-grade-selection/${match[2]}`;
  const product=/^\/products\/([^/]+)$/.exec(path);
  return product?`${productHref(product[1])}${match[2]}`:href;
}
