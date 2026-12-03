import Link from 'next/link';
import Counter from './Counter';
import {getTestUsers} from '../_lib/data-service';
export default async function ServerUsers(){const {users,offline}=await getTestUsers();return <section className="mt-12 border-t border-primary-800 pt-6"><h2 className="text-xl text-accent-400 mb-4">SSR / RSC demonstration (Lab 14)</h2><Counter userCount={users.length}/>{offline?<p className="mt-3">JSONPlaceholder is temporarily unavailable.</p>:<details className="mt-4"><summary>Users loaded by the server</summary><ul className="list-disc pl-6">{users.map(u=><li key={u.id}>{u.name}</li>)}</ul></details>}<Link href="/image-quality" className="inline-block mt-5 underline">Image quality experiment →</Link></section>}
