'use client';
import {useEffect} from 'react';
export default function Error({error,reset}){useEffect(()=>{console.error(error)},[error]);return <main className="p-12 flex flex-col items-center gap-6 text-center"><h1 className="text-3xl font-semibold">Something went wrong!</h1><p className="text-lg" role="alert">{error?.message||'Unknown error'}</p>{error?.digest&&<p className="text-sm text-primary-400">Reference: {error.digest}</p>}<button className="btn" onClick={reset}>Try again</button></main>}
