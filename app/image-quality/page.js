import QualityTest from "../_components/QualityTest";
export const metadata={title:"Image quality experiment"};
export default function Page(){return <main className="max-w-6xl w-full mx-auto px-5 py-12"><h1 className="text-3xl text-accent-400 mb-5">Image quality experiment</h1><p className="mb-6">Compare the same source at width 640 pixels and quality 40, 75 and 90. Click to measure the real response sizes from the Next.js image optimizer.</p><QualityTest/></main>}
