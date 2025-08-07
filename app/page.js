import Link from "next/link";

export default function Home() {
  return (
    <>
      <h2>Welcome to the App Directory Home Page!</h2>
      <Link href="/about">
        <button>Go to About Page</button>
      </Link>
    </>
  );
}
