export type FaqQuestion={question:string;answer:string};

export function faqSchema(questions:readonly FaqQuestion[],id?:string) {
  return {
    '@context':'https://schema.org',
    '@type':'FAQPage',
    ...(id?{'@id':id}:{}),
    mainEntity:questions.map(({question,answer})=>({
      '@type':'Question',name:question,acceptedAnswer:{'@type':'Answer',text:answer},
    })),
  };
}
