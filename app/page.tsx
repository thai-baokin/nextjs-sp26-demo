import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex w-full max-w-3xl flex-col items-center py-32 px-16 bg-white dark:bg-black sm:items-start gap-8">
        <Image
          className="dark:invert"
          src="/next.svg"
          alt="Next.js logo"
          width={100}
          height={20}
          priority
        />

        <h1 className="text-2xl font-bold">Chào mừng!</h1>
        <p className="text-zinc-600">Truy cập trang cá nhân của bạn:</p>
        <Link href="/profile" className="rounded-md bg-blue-500 px-4 py-2 text-white hover:bg-blue-600">Xem profile</Link>
      </main>
    </div>
  );
}
