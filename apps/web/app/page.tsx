"use client";

// import { userAgent } from "next/server";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "~/hooks/api/auth";

// export default async function Home() {
export default function Home() {
  // const { message } = await api.abhishek.query({ email: "virat@kohli.com" });
  // const { data } = trpc.abhishek.useQuery({ email: "virat@kohli09.com" });
  const { user } = useUser();
  const router = useRouter();

  useEffect(() => { 
    if (user && user.id) {
      router.replace("/dashboard");
    } else { 
      router.replace("/login");
    }
  }, [user, router]);

  return (
    <main className="min-h-screen min-w-screen flex justify-center items-center">
      <div>
        {/* <h2>Server Status: {message}</h2> */}
        {/* <h2>Name: {data?.message}</h2> */}
        { JSON.stringify(user, null, 2)}
      </div>
    </main>
  );
}
