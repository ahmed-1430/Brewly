'use client';
export default function ErrorPage({reset}:{reset:()=>void}){return <section className="section page-intro"><h1>A brief pause.</h1><p>Something interrupted this page. Please try again.</p><button className="button dark" onClick={reset}>Try again</button></section>}
