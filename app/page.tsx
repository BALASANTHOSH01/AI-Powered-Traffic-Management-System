import { redirect } from "next/navigation"


export default function Home() {
  redirect("/auth");
  return (
    <>
      <p>
        redirecting to the auth...
      </p>
    </>
  )
}
