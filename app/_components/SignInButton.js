import Link from 'next/link';
export default function SignInButton({next='/account'}){return <Link className="btn" href={`/login?next=${encodeURIComponent(next)}`}>Sign in</Link>}
