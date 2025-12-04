import { redirect } from 'next/navigation'

export default function GetStartedPage() {
  // Keep "/get-started" links working, but send users straight to sign up.
  redirect('/sign-up')
}
