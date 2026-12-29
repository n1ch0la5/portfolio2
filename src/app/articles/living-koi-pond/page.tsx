import type { Metadata } from "next";
import Image from "next/image";
import ClipVideo from "@/components/ClipVideo";
import FeedKoi from "@/components/FeedKoi";
import Footer from "@/components/Footer";
import LaunchSignup from "@/components/LaunchSignup";
import ShareLinks from "@/components/ShareLinks";
import { personalInfo } from "@/data/resume";

const YOUTUBE_URL = "https://youtu.be/uYbD5BOFrZ8";

const TITLE = "My TV’s fish tank disappeared, so I built a living koi pond";
const DESCRIPTION =
  "Painted in Blender, taught to swim from fish science, and squeezed into 3.9 MB for Roku.";
const PATH = "/articles/living-koi-pond";
const IMG = "/images/koi-pond";
// Bump the version when og.jpg changes, or link previews keep the old picture.
const OG_IMAGE = `${IMG}/og.jpg?v=3`;

export const metadata: Metadata = {
  title: `${TITLE} | Nick Johnson`,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PATH,
    type: "article",
    publishedTime: "2026-12-25",
    modifiedTime: "2026-12-29",
    authors: ["Nick Johnson"],
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Koi swimming in a painted pond at golden hour",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
};

const links = {
  aquarium:
    "https://www.pcgamer.com/gaming-industry/a-former-air-force-pilot-was-so-disappointed-with-windows-95s-aquarium-screensaver-that-he-established-a-25-year-dynasty-of-digital-fish-that-continues-to-this-day",
  rokuGuide: "https://developer.roku.com/dev/docs/screensavers",
  rokuCert: "https://developer.roku.com/dev/docs/certification",
  wave: "https://sites.harvard.edu/glauder/files/2022/02/DiSanto.Goerig.etal_.megakinematics.ALL_.2021.pdf",
  glide: "https://arxiv.org/pdf/1703.06185",
  flocks:
    "https://www.cs.princeton.edu/courses/archive/spr01/cs598b/papers/reynolds87.pdf",
  plants:
    "https://yakari.polytechnique.fr/Django-pub/documents/delangre2019rp-1pp.pdf",
  dragonfly: "https://arxiv.org/pdf/physics/0404041",
  fireflies:
    "https://news.ncsu.edu/2019/07/how-fireflies-glow-and-what-signals-theyre-sending/",
};

const sizes = [
  ["Koi pictures", "2,585", "2.39 MB"],
  ["All other pictures", "173", "1.20 MB"],
  ["Code and settings", "about 2,300 lines of code", "0.06 MB"],
  ["The package’s own file listing", "2,771 entries", "0.27 MB"],
];

function A({ href, children }: { href: string; children: React.ReactNode }) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="text-blue-400 underline decoration-blue-400/40 underline-offset-4 transition-colors hover:decoration-blue-400"
    >
      {children}
    </a>
  );
}

function H2({ id, children }: { id?: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="pt-10 text-2xl font-bold text-white sm:text-3xl">
      {children}
    </h2>
  );
}

function B({ children }: { children: React.ReactNode }) {
  return <strong className="font-semibold text-white">{children}</strong>;
}

function List({ children }: { children: React.ReactNode }) {
  return (
    <ul className="list-disc space-y-3 pl-5 marker:text-gray-600">{children}</ul>
  );
}

function Figure({
  caption,
  children,
}: {
  caption: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <figure className="py-4">
      <div className="border border-white/10">{children}</div>
      <figcaption className="mt-3 font-mono text-xs leading-relaxed text-gray-400">
        {caption}
      </figcaption>
    </figure>
  );
}

function Picture({
  file,
  alt,
  width,
  height,
}: {
  file: string;
  alt: string;
  width: number;
  height: number;
}) {
  return (
    <Image
      src={`${IMG}/${file}`}
      alt={alt}
      width={width}
      height={height}
      className="h-auto w-full"
    />
  );
}

export default function LivingKoiPondArticle() {
  return (
    <>
      <header className="border-b border-white/10">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a
            href="/"
            aria-label="Nick Johnson, home"
            className="font-mono text-xl font-bold text-blue-400"
          >
            NJ
          </a>
          <a
            href="/#projects"
            className="text-sm font-medium text-gray-400 transition-colors hover:text-white"
          >
            See my other work
          </a>
        </nav>
      </header>

      <main className="px-6 py-16 sm:py-24">
        <article className="mx-auto max-w-2xl space-y-6 text-lg leading-relaxed text-gray-300">
          <header>
            <h1 className="text-4xl font-bold leading-tight text-white sm:text-5xl">
              {TITLE}
            </h1>
            <p className="mt-6 text-xl text-gray-400">{DESCRIPTION}</p>
            <p className="mt-6 font-mono text-sm text-gray-400">
              <time dateTime="2026-12-25">Dec 25, 2026</time> · Updated{" "}
              <time dateTime="2026-12-29">Dec 29, 2026</time> · Nick Johnson ·{" "}
              <A href="#about-me">Open to remote roles</A>
            </p>
          </header>

          <Figure
            caption={
              <>
                Seventeen seconds of the pond. Two koi pass, circle and part.{" "}
                <A href={YOUTUBE_URL}>
                  Watch two hours of an earlier version in 4K on YouTube
                </A>
                .
              </>
            }
          >
            <ClipVideo
              src={`${IMG}/pond.mp4`}
              poster={`${IMG}/pond-poster.webp`}
              label="The pond at golden hour. A yellow koi and a spotted koi circle each other while a butterfly koi swims past"
              width={1280}
              height={720}
            />
          </Figure>

          <p>
            On December 1, 2026, the fish tank disappeared from my TV. It was a
            screensaver, and I missed it more than I expected to. I looked for
            something else that felt alive. Nothing measured up, so I started
            building my own.
          </p>
          <p>
            The tank was Aquatic Life, Roku’s version of Jim Sachs’s{" "}
            <A href={links.aquarium}>Marine Aquarium</A>. He has been setting
            the bar for fish on a screen since 2000. Mine is a different thing:
            a koi pond, with its own art and its own way of working.
          </p>
          <p>
            It’s called Living Koi Pond, and it isn’t a video. The koi decide
            where to swim, petals fall when they fall, and the light follows the
            clock, so it is dusk in the pond when it is dusk outside. Nothing
            loops.
          </p>
          <p>
            The hard part was the box it had to fit in: a 4 MB limit, on a
            streaming stick that is probably the least powerful computer in the
            house.
          </p>
          <p>
            I’ve spent most of my career on web applications, so graphics,
            animation and TV hardware were all new to me. I
            designed Living Koi Pond and built it with Claude, an AI coding
            tool, which I used to help write the Blender scripts and the code. I
            mocked up the look and tested build after build on my own TV until
            the fish stopped breaking.
          </p>

          <H2>The constraint</H2>
          <p>
            A looping video would have been easier. But{" "}
            <A href={links.rokuGuide}>Roku’s guide</A> puts its video player on
            the prohibited list and says screensavers shouldn’t play video. Roku
            also caps an app at <A href={links.rokuCert}>4 MB</A>, which is
            about one phone photo.
          </p>
          <p>
            I could have shown a slideshow, but I wanted the pond to move. And I
            ruled out live 3D, because the cheapest sticks have very
            little power.
          </p>
          <p>That left pictures. For each one, I get four moves:</p>
          <List>
            <li>slide it</li>
            <li>turn it</li>
            <li>stretch it</li>
            <li>fade it</li>
          </List>
          <p>
            I can’t bend a picture, or even slant it. Every fish, leaf and
            ripple had to come from those four moves.
          </p>

          <Figure caption="The pond is a stack of flat pictures. The Roku only ever moves them.">
            <Picture
              file="layers.webp"
              alt="The pond split into layers: stones, light and shadow, koi, pads and petals, rocks and plants, then all together"
              width={2000}
              height={852}
            />
          </Figure>

          <H2>Painting it in Blender</H2>
          <p>
            Blender does the hard rendering once, on a computer. The TV gets
            paintings.
          </p>
          <p>
            The stones, lily pads, lotus, cherry branch and every koi started as
            3D models. Each of the six koi was rendered from 32 directions. That
            makes 192 fish, softened afterward so they look brushed instead of
            computed. The koi’s heading picks the painting, and as it turns, one
            painting fades into the next.
          </p>

          <Figure caption="One koi, 32 directions. There are five more like it.">
            <Picture
              file="directions.webp"
              alt="One red and white koi shown from 32 directions in a grid"
              width={2000}
              height={1000}
            />
          </Figure>

          <p>
            The whole day uses the same art. Night is the daytime pond with a
            blue tint, so it adds almost nothing to the download.
          </p>

          <Figure caption="Dawn to late night, all from the same art.">
            <Picture
              file="day.webp"
              alt="Twelve views of the pond from dawn to late night"
              width={1920}
              height={1440}
            />
          </Figure>

          <p>
            Most of my notes were about removing things. The floor got darker
            and plainer in nearly every round, until the koi were the brightest
            thing on the screen.
          </p>

          <H2>Teaching koi to swim</H2>
          <p>
            My first koi bent in the turns, but it slid through the water like a
            sticker. A fish that moves wrong looks dead, however well it’s
            painted. So I stopped adjusting numbers by eye and went to the
            research.
          </p>

          <Figure caption="The first koi that swam, beside the pond now.">
            <ClipVideo
              src={`${IMG}/before-after.mp4`}
              poster={`${IMG}/before-after-poster.webp`}
              label="Left, the first koi alone on a blurry floor. Right, the pond now, with two koi circling below a butterfly koi"
              width={1440}
              height={720}
            />
          </Figure>

          <p>
            <B>The body is a wave.</B> Fish of very different shapes share one
            pattern:{" "}
            <A href={links.wave}>
              a wave runs from head to tail and grows on the way
            </A>
            . In my koi, the nose barely moves and the tail does the work. The
            app sends that wave down each koi’s spine and lays the pieces of the
            painting along it.
          </p>
          <p>
            <B>They beat, then glide.</B> Koi give a few strokes and coast. One
            study of koi <A href={links.glide}>estimated a 45% energy saving</A>{" "}
            from swimming that way. My koi beat for about three seconds, then
            glide for six or seven. The rest between strokes is what makes the
            pond calm.
          </p>
          <p>
            <B>They look ahead.</B> Three times a second, each koi tests nine
            curves in front of it and scores them. A curve scores well if it
            leads toward a spot the koi likes, and badly if it hits a rock or
            crosses another koi’s path.
            The best score wins. Craig Reynolds showed in 1987 that{" "}
            <A href={links.flocks}>
              a few simple rules can make a believable flock
            </A>
            . This is a small cousin of that idea.
          </p>

          <Figure caption="One koi’s nine options at a single moment. It took the yellow one.">
            <Picture
              file="nine-curves.webp"
              alt="A red and white butterfly koi with nine curves drawn ahead of it, one highlighted in yellow"
              width={1920}
              height={1080}
            />
          </Figure>

          <p>
            <B>They have habits.</B> Each koi has its own pace, favorite depth
            and favorite corners. Some like company, so pairs and trios form,
            travel together for a while and drift apart. About every 15 to 20
            minutes, two koi that pass head to tail curl around each other for a
            turn or two. I couldn’t find a study that measured that dance, so
            its size and timing are my own guesses.
          </p>
          <p>The rest of the pond got the same treatment:</p>
          <List>
            <li>
              <B>Wind.</B> Real stems{" "}
              <A href={links.plants}>swing a few times after a gust</A> before
              they settle. My leaves do too, and each gust crosses the pond from
              left to right.
            </li>
            <li>
              <B>The dragonfly.</B> A hovering hawker beats its wings{" "}
              <A href={links.dragonfly}>36 times a second</A>. A TV can’t show
              that cleanly, so the blur is painted into the wings.
            </li>
            <li>
              <B>Fireflies.</B> They copy the Big Dipper, a common type of
              lightning bug that makes{" "}
              <A href={links.fireflies}>
                a one-second flash about every five seconds
              </A>
              . It swoops as it glows, drawing the letter J in the air.
            </li>
          </List>

          <H2>The bug that wouldn’t die</H2>
          <p>
            Build after build, the fish broke. A tail would split into sections
            in a turn, or a fin would float beside its owner.
          </p>
          <p>
            To bend a painting with only four moves, I cut it into strips and
            turn each strip a little. My early versions also tried to slant each
            strip so its edge met the next one. That slant is where it kept
            going wrong. Claude patched it again and again, and I kept sending
            it back.
          </p>
          <p>
            The fix was to stop slanting. Each koi is now 15 soft pieces, or 21
            for the long-finned butterfly koi. They only turn and stretch, and
            each one fades into its neighbors, so there is
            no joint left to open.
          </p>

          <Figure caption="The same koi, pulled apart and put together.">
            <Picture
              file="pieces.webp"
              alt="A koi pulled apart into its soft-edged pieces, above the same koi assembled"
              width={1600}
              height={660}
            />
          </Figure>

          <p>
            A second bug was quieter. When two koi crossed, one could pop
            through the other halfway. The app draws deeper koi first, and their
            depth changes as they swim, so the order sometimes flipped while
            they overlapped. Now two koi can only trade places when they aren’t
            touching. In four simulated hours, the old rule caused 462 visible
            swaps, and the new one caused none.
          </p>

          <H2>Making it deeper</H2>
          <p>
            Once the fish held together, the pond around them started to look
            flat.
          </p>
          <p>
            So the floor now falls away, from pale stones on the left to dark
            water on the right. The app keeps a small map of depths, 17 squares
            by 10. The koi, their shadows and the light all follow it. Over the
            stones, the koi stay bright and near the surface. Over the deep end,
            they can sink and fade.
          </p>

          <Figure
            caption={
              <>
                The pond when I first published this, and four days later.
                <span className="sm:hidden"> Swipe to compare.</span>
              </>
            }
          >
            {/* On a phone the two halves are too small to compare, so it scrolls sideways. */}
            <div
              role="group"
              aria-label="Before and after picture"
              tabIndex={0}
              className="overflow-x-auto"
            >
              <div className="w-[40rem] sm:w-auto">
                <Picture
                  file="old-and-new.webp"
                  alt="Two views of the pond at golden hour. On the left, an even floor of stones. On the right, stones that fall away into dark water"
                  width={2000}
                  height={610}
                />
              </div>
            </div>
          </Figure>

          <p>
            The new water came with a bug I could only see on my TV: bands in
            the dark corner. Close to black, a screen has very few shades to
            work with, so a faint haze of reflected sky broke into steps. Rain
            gave it away. When a shower hid the reflection, the bands went too.
            I took the haze out and kept only the bright glints.
          </p>
          <p>
            I slowed the pond down as well. The koi glide for longer and stay
            for longer, and about every five minutes everything goes quiet for a
            minute or so.
          </p>

          <H2>Fitting it in</H2>
          <table className="w-full border-collapse text-left text-base">
            <thead>
              <tr className="border-b border-white/20 font-mono text-xs text-gray-400">
                <th scope="col" className="py-3 pr-4 font-medium">What</th>
                <th scope="col" className="py-3 pr-4 font-medium">Count</th>
                <th scope="col" className="py-3 text-right font-medium">Size</th>
              </tr>
            </thead>
            <tbody>
              {sizes.map(([what, count, size]) => (
                <tr key={what} className="border-b border-white/10 align-top">
                  <th scope="row" className="py-3 pr-4 font-normal">{what}</th>
                  <td className="py-3 pr-4 font-mono text-sm">{count}</td>
                  <td className="whitespace-nowrap py-3 text-right font-mono text-sm">
                    {size}
                  </td>
                </tr>
              ))}
              <tr className="font-semibold text-white">
                <th scope="row" colSpan={2} className="py-3 pr-4">Whole app</th>
                <td className="whitespace-nowrap py-3 text-right font-mono text-sm">
                  3.93 MB
                </td>
              </tr>
            </tbody>
          </table>
          <p>
            The file listing surprised me. Cutting koi into thousands of tiny
            pictures means paying for thousands of file names. It used to take
            0.44 MB. Shortening one folder name and dropping some hidden extras
            cut it by more than a third, and it still costs over four times as
            much as the code.
          </p>
          <p>
            Three things kept it under the limit. One set of art covers dawn,
            noon, dusk and night. Each koi has one tail painting, turned ahead
            of time to each heading, which takes less room and never flickers.
            And the pond floor is mostly in shadow, so I squeeze it harder than
            the koi.
          </p>
          <p>
            To save power, a koi that swims out of view stops being calculated
            until it’s due back.
          </p>

          <H2 id="whats-next">What’s next</H2>
          <p>
            Living Koi Pond runs on my own Roku. I still have to test it on the
            cheapest stick and on a 720p TV, which is where the constraint
            really bites.
          </p>
          <p>
            It isn’t out yet. At release, the download link will appear on this
            page.
          </p>
          <LaunchSignup email={personalInfo.email} />
          <p>
            Until then, here are two hours of an earlier version to put on your TV.
          </p>
          <a
            href={YOUTUBE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex max-w-full items-center border border-white/15 transition-colors hover:border-white/30"
          >
            <span className="relative block w-36 shrink-0">
              <Image
                src={`${IMG}/youtube-thumb.webp`}
                alt="Living Koi Pond: two-hour 4K video on YouTube"
                width={432}
                height={243}
                className="h-auto w-full"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 flex items-center justify-center"
              >
                <span className="flex h-7 w-10 items-center justify-center bg-blue-600 text-white transition-colors group-hover:bg-blue-500">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
                    <path d="M7 4v16l13-8z" />
                  </svg>
                </span>
              </span>
            </span>
            <span className="block px-5 py-3">
              <span className="block text-base font-semibold text-white">
                Watch it on YouTube
              </span>
              <span className="mt-1 block font-mono text-xs text-gray-400">
                2 hours · 4K · lofi music
              </span>
            </span>
          </a>

          <section aria-label="Feed the koi or share" className="pt-10">
            <p className="font-semibold text-white">
              Thanks for reading. If you liked it, feed the koi or share it.
            </p>
            <div className="mt-4 flex flex-col gap-4 border-y border-white/15 py-4 sm:flex-row sm:items-center sm:justify-between">
              <FeedKoi />
              <ShareLinks url={`https://nicksjohnson.com${PATH}`} title={TITLE} />
            </div>
          </section>

          <H2 id="about-me">About me</H2>
          <p>
            I’m Nick Johnson, a senior full-stack engineer. I’ve spent over
            10 years building web applications, working in TypeScript, Vue and
            React, with a long history in Laravel and PHP.
          </p>
          <p>
            This project is a fair sample of how I work. I took on a
            platform I’d never built for, with tight limits, went to the research
            when guessing failed, and directed AI tools until the result held
            up.
          </p>
          <p>
            I’m looking for a fully remote role as a full-stack engineer: see my
            work at <A href="/">nicksjohnson.com</A> or find me on{" "}
            <A href={personalInfo.linkedin}>LinkedIn</A>.
          </p>

          <H2>Sources</H2>
          <ul className="list-disc space-y-3 pl-5 text-base text-gray-400 marker:text-gray-600">
            <li>
              <A href={links.wave}>
                Convergence of undulatory swimming kinematics across a diversity
                of fishes
              </A>
              , Di Santo and others, PNAS, 2021
            </li>
            <li>
              <A href={links.glide}>
                Unsteady propulsion by an intermittent swimming gait
              </A>
              , Akoz and Moored, 2017, which reports the koi estimate by Wu,
              Yang and Zeng, 2007
            </li>
            <li>
              <A href={links.flocks}>Flocks, herds, and schools</A>, Craig
              Reynolds, 1987
            </li>
            <li>
              <A href={links.plants}>Plant vibrations at all scales</A>,
              Emmanuel de Langre, 2019
            </li>
            <li>
              <A href={links.dragonfly}>
                A computational study of the aerodynamic forces and power
                requirements of dragonfly hovering
              </A>
              , Sun and Lan, 2004
            </li>
            <li>
              <A href={links.fireflies}>
                How fireflies glow and what signals they’re sending
              </A>
              , NC State, 2019
            </li>
            <li>
              <A href={links.aquarium}>
                The history of the Marine Aquarium screensaver
              </A>
              , PC Gamer
            </li>
            <li>
              <A href={links.rokuGuide}>Roku screensaver guide</A> and{" "}
              <A href={links.rokuCert}>certification criteria</A>
            </li>
          </ul>
        </article>
      </main>
      <Footer />
    </>
  );
}
