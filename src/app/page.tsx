import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <main className="space-y-16 md:space-y-24">
     
      <div className="space-y-6 text-center md:text-left">

        <div className="flex flex-col md:flex-row items-center md:items-end gap-6 md:gap-8 text-center md:text-left">
          <div className="relative w-32 h-32 md:w-40 md:h-43 rounded-full overflow-hidden border-4 border-gray-200 shadow-lg">
            <Image
              src="/GM Kelly.png"
              alt="Gm Kelly - curious software engineer"
              fill
              className="object-cover"
              priority
            />
          </div>

          <h1 className="text-5xl md:text-7xl font-black tracking-tight">
            # Kelly Lee
          </h1>
        </div>
        
        <div className="space-y-6 text-xl md:text-2xl leading-relaxed">
          <p>
            Hi, I&apos;m a full-stack software engineer building production-ready apps in modern JavaScript ecosystems.
          </p>
          <p>
            I&apos;ve built production-grade apps using React, Next.js (App Router & Server Components), TypeScript, Node/Express, MongoDB/PostgreSQL, and more.
          </p>
          <p>
            Currently focusing on freelance & contract work — helping startups, small businesses, and companies ship fast, clean, and maintainable code.
            Comfortable working remotely, across time zones, with clear communication and clean commits.
          </p>
          <p>
            curious software engineer creating things ⚡ leveling up every day in sunny Australia 🇦🇺
          </p>
        </div>
      </div>


      <div className="space-y-6">
        <h2 className="text-3xl md:text-4xl font-bold">my journey in tech 🛠️</h2>
        <div className="space-y-4 text-lg leading-relaxed">
          <p>from JavaScript development → went from basics to building real interactive UIs with components, props, state, events, hooks, and more.</p>
          
          <p>2024: joined an Ethereum hackathon → got hands-on with blockchain concepts, smart contracts in DeFi, and decentralized projects.</p>
          
          <p>deep into Full Stack Open → built notes app (CRUD, toggle important, filter/show-all), phonebook (add/search persons, prevent duplicates, form validation), blog list app (user auth, create/like/comment blogs, sort by likes, own-blog delete, responsive UI), backend with Node/Express/MongoDB, Jest unit tests + Playwright E2E, custom hooks, refs/imperative handle, state lifting, refactoring, Morgan logging, error handling, deployment patterns.</p>
          
          <p>now: freelancing/contracting → i build clean modern websites for small businesses (beauty salon booking + gallery, clinic appointment + patient info, accountant services + tax tools, responsive/fast/mobile-first). also experimenting with mobile apps (React Native) and DeFi tools (wallets, on-chain interactions).</p>
        </div>
      </div>

      {/* Things I can build / shipped */}
      <div className="space-y-6">
        <h2 className="text-3xl md:text-4xl font-bold">things i can build // things i&apos;ve shipped 🚀</h2>
        <ul className="space-y-4 text-xl">
          <li>
            <span className="font-medium">business websites for local services</span> (beauty salons, clinics, accountants, therapists — booking forms, galleries, contact, SEO-friendly) →
          </li>
          <li>
            <span className="font-medium">full-stack CRUD apps</span> (notes — admin dashboards, user auth, data filtering/sorting) →
          </li>
          <li>
            <span className="font-medium">blog / content platforms</span> (blog app — posts with likes/comments, user roles, responsive + tested) →
          </li>
          <li>
            <span className="font-medium">refactoring & testing existing code</span> (clean up React components, add Jest/Playwright tests, fix bugs, lift state, add custom hooks) →
          </li>
          <li>
            <span className="font-medium">backend APIs</span> (Node/Express + MongoDB/PostgreSQL — REST endpoints, auth, validation, logging) →
          </li>
          <li>
            <span className="font-medium">mobile prototypes</span> (React Native basics — simple apps with navigation, storage, API calls) →
          </li>
          <li>
            <span className="font-medium">DeFi experiments</span> (wallet connects, read on-chain data, basic interactions) →
          </li>
        </ul>
      </div>

      {/* Contact */}
      <div className="pt-12 border-t border-gray-200 text-center space-y-6">
        <h2 className="text-3xl font-bold">let&apos;s build something 💻 </h2>
        <p className="text-xl">
          open for freelance/contract gigs → small business sites, full-stack features, code cleanup, prototypes.
        </p>
        <div className="flex flex-col md:flex-row gap-6 justify-center text-lg">
          <Link 
            href="https://au.linkedin.com/in/kelly-lee-6a1120237" 
            target="_blank"
            className="hover:underline"
          >
            message on linkedin →
          </Link>
          <Link 
            href="https://x.com/GY31891843" 
            target="_blank"
            className="hover:underline"
          >
            dm on x (@GY31891843) →
          </Link>
        </div>
        <p className="text-sm text-gray-500 pt-8">
          keep going — gm 2026
        </p>
      </div>
    </main>
  );
}