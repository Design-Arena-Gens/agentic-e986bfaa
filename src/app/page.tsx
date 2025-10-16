
import Image from 'next/image'

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24">
      <header className="w-full max-w-5xl items-center justify-between font-mono text-sm lg:flex">
        <p className="text-2xl font-bold">Crumbl</p>
      </header>

      <section className="text-center my-16">
        <h1 className="text-6xl font-headline font-bold">Get a $100 Crumbl Gift Card!</h1>
        <p className="text-xl mt-4">Your opinion is worth a sweet treat. Take our survey and complete a few offers to claim your reward.</p>
        <div className="mt-8">
          <Image
            src="/placeholder-cookies.svg"
            alt="Crumbl Cookies"
            width={500}
            height={300}
            className="inline-block"
          />
        </div>
        <button className="bg-black text-white font-bold py-4 px-8 mt-8 rounded-full text-xl uppercase">
          Start Now For Your $100 Gift Card
        </button>
      </section>

      <section className="w-full max-w-5xl my-16">
        <h2 className="text-4xl font-headline font-bold text-center">How to Get Your Gift Card in 3 Easy Steps</h2>
        <div className="flex flex-col md:flex-row justify-around mt-8 text-center">
          <div className="p-4">
            <h3 className="text-2xl font-bold">1. Take a Quick Survey</h3>
            <p>Share your opinions on our short and easy survey.</p>
          </div>
          <div className="p-4">
            <h3 className="text-2xl font-bold">2. Complete a Few Offers</h3>
            <p>Complete a few offers from our partners.</p>
          </div>
          <div className="p-4">
            <h3 className="text-2xl font-bold">3. Receive Your Gift Card</h3>
            <p>Once completed, you&apos;ll receive your $100 Crumbl gift card.</p>
          </div>
        </div>
      </section>

      <section className="w-full max-w-5xl my-16 bg-crumbl-pink p-16 rounded-lg">
        <h2 className="text-4xl font-headline font-bold text-center">Don&apos;t Just Take Our Word For It</h2>
        <div className="flex flex-col md:flex-row justify-around mt-8 text-center">
          <div className="p-4">
            <Image
              src="/placeholder-person.svg"
              alt="Person"
              width={100}
              height={100}
              className="rounded-full inline-block"
            />
            <p className="mt-4">&quot;I love Crumbl and this was so easy!&quot;</p>
            <p className="font-bold">- Jessica L.</p>
          </div>
          <div className="p-4">
            <Image
              src="/placeholder-person.svg"
              alt="Person"
              width={100}
              height={100}
              className="rounded-full inline-block"
            />
            <p className="mt-4">&quot;Got my gift card in a few days. So worth it!&quot;</p>
            <p className="font-bold">- Mike P.</p>
          </div>
          <div className="p-4">
            <Image
              src="/placeholder-person.svg"
              alt="Person"
              width={100}
              height={100}
              className="rounded-full inline-block"
            />
            <p className="mt-4">&quot;More cookies for me! Thanks!&quot;</p>
            <p className="font-bold">- Sarah K.</p>
          </div>
        </div>
      </section>

      <section className="text-center my-16">
        <h2 className="text-4xl font-headline font-bold">Ready to Get Your Crumbl On?</h2>
        <button className="bg-black text-white font-bold py-4 px-8 mt-8 rounded-full text-xl uppercase">
          Claim your $100 Gift Card Now
        </button>
      </section>

      <footer className="w-full max-w-5xl text-center text-sm">
        <p><a href="#" className="underline">Privacy Policy</a> | <a href="#" className="underline">Terms of Service</a></p>
        <p className="mt-4 text-xs">This is an advertisement. This promotion is not affiliated with, sponsored by, or endorsed by Crumbl. The logos and other identifying marks attached are trademarks of and owned by each represented company and/or its affiliates. See complete terms and conditions for this offer.</p>
      </footer>
    </main>
  )
}
