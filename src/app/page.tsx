export default function Home() {
  return (
    <main className="text-center">
      <h1>Welcome to Home Page</h1>
      <img
        src="/front.jpg"
        alt="front.jpg"
        width={32}
        height={32}
        className="mx-auto my-4"
      />
      <p>This is the default page created by Next.js.</p>
    </main>
  );
}
