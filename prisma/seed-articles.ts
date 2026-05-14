import { PrismaClient } from "@prisma/client"
import { PrismaPg } from "@prisma/adapter-pg"
import * as dotenv from "dotenv"
dotenv.config({ path: ".env" })

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! })
const prisma = new PrismaClient({ adapter })

// ---------------------------------------------------------------------------
// HTML content for mastering-typescript-generics
// ---------------------------------------------------------------------------
const typescriptGenericsHtml = `
<h2>What Generics Actually Are</h2>
<p>The shortest explanation: <strong>generics let you write code that works with multiple types without throwing away type information.</strong></p>
<p>Consider this function that grabs a value from an object by key:</p>
<pre><code class="language-typescript">// The naive approach — you lose all type information
function getProperty(obj: object, key: string): any {
  return (obj as any)[key]
}

// The generic approach — TypeScript knows exactly what you're getting back
function getProperty&lt;T, K extends keyof T&gt;(obj: T, key: K): T[K] {
  return obj[key]
}

// Usage
const user = { name: "Alan", age: 28, city: "Semarang" }

const name = getProperty(user, "name")   // TypeScript knows this is string
const age = getProperty(user, "age")     // TypeScript knows this is number
// getProperty(user, "email")            // Error: "email" is not a key of user</code></pre>
<p>In the naive version, you get an <code>any</code> back and you've told the compiler to stop helping you. In the generic version, <code>T</code> captures the type of <code>obj</code>, <code>K extends keyof T</code> ensures <code>key</code> is actually a valid key of that object, and <code>T[K]</code> is the return type — which TypeScript resolves to the actual type of that property. Not <code>any</code>. Not <code>unknown</code>. The exact type.</p>

<h2>Constraints: Telling TypeScript What You Expect</h2>
<p><code>extends</code> in generics is not the same <code>extends</code> as class inheritance. In this context it means "must be assignable to" — it's a constraint.</p>
<pre><code class="language-typescript">// Without constraint — T could be anything, including number or boolean
function printLength&lt;T&gt;(value: T): void {
  console.log(value.length) // Error: Property 'length' does not exist on type 'T'
}

// With constraint — T must have a length property
function printLength&lt;T extends { length: number }&gt;(value: T): void {
  console.log(value.length) // Works fine
}

printLength("hello")         // string has .length — OK
printLength([1, 2, 3])       // array has .length — OK
printLength({ length: 42 })  // object with length — OK
printLength(42)              // Error: number doesn't have .length</code></pre>
<p>I spent two hours fighting the TypeScript compiler on this one when I tried to write a generic sort function. I kept getting errors accessing properties that I knew existed, and the fix in every case was: add the right constraint.</p>

<h2>Conditional Types: Types That Make Decisions</h2>
<p>This is where things get genuinely powerful, and also genuinely confusing the first time you see it.</p>
<pre><code class="language-typescript">// The built-in NonNullable uses a conditional type
type NonNullable&lt;T&gt; = T extends null | undefined ? never : T

// Usage
type A = NonNullable&lt;string | null&gt;        // string
type B = NonNullable&lt;number | undefined&gt;   // number
type C = NonNullable&lt;null&gt;                 // never</code></pre>
<p>The syntax <code>T extends X ? Y : Z</code> reads as: "if <code>T</code> is assignable to <code>X</code>, resolve to <code>Y</code>, otherwise resolve to <code>Z</code>". When <code>T</code> is a union like <code>string | null</code>, TypeScript distributes the conditional over each member of the union individually.</p>
<blockquote><p><strong>Note:</strong> The <code>never</code> type means "this can never happen" — a value of type <code>never</code> cannot exist. When TypeScript sees <code>string | never</code>, it simplifies to just <code>string</code>, because <code>never</code> contributes nothing to a union. This is exactly what you want when filtering out <code>null</code> and <code>undefined</code>.</p></blockquote>

<h2>The infer Keyword: Extracting Types from Types</h2>
<p><code>infer</code> only works inside conditional types and it lets you extract a type from a pattern match. The classic example is inferring the return type of a function:</p>
<pre><code class="language-typescript">// What ReturnType actually looks like under the hood
type MyReturnType&lt;T&gt; = T extends (...args: any[]) =&gt; infer R ? R : never

function fetchUser(): Promise&lt;{ id: string; name: string }&gt; {
  return Promise.resolve({ id: "1", name: "Alan" })
}

type UserResponse = MyReturnType&lt;typeof fetchUser&gt;
// UserResponse = Promise&lt;{ id: string; name: string }&gt;</code></pre>
<p>The <code>infer R</code> part says "if <code>T</code> matches the pattern <code>(...args: any[]) =&gt; something</code>, capture that <code>something</code> as <code>R</code> and use it". It's pattern matching for types.</p>

<h2>A Real-World Example: Typed API Response Wrapper</h2>
<p>Here's something I actually use. When you're working with an API, responses generally have a consistent shape — data when it works, an error when it doesn't.</p>
<pre><code class="language-typescript">// A generic API response wrapper
type ApiResponse&lt;T&gt; = {
  data: T | null
  error: string | null
  status: number
}

// Generic fetch helper with typed response
async function apiFetch&lt;T&gt;(url: string): Promise&lt;ApiResponse&lt;T&gt;&gt; {
  try {
    const res = await fetch(url)
    const data = await res.json() as T
    return { data, error: null, status: res.status }
  } catch (err) {
    return {
      data: null,
      error: err instanceof Error ? err.message : "Unknown error",
      status: 500,
    }
  }
}

// Define your response shapes separately
type User = {
  id: string
  name: string
  email: string
}

// Usage — TypeScript knows exactly what you're getting back
const userResponse = await apiFetch&lt;User&gt;("/api/users/1")
if (userResponse.data) {
  console.log(userResponse.data.name)   // TypeScript: string — OK
  console.log(userResponse.data.title)  // Error: property 'title' doesn't exist on User
}</code></pre>

<h2>Common Pitfalls</h2>
<h3>Generic Constraints That Are Too Broad</h3>
<p><code>T extends object</code> is almost never what you want. It allows arrays, functions, class instances — basically anything that isn't a primitive. Be specific. If you need an object with particular fields, write out those fields.</p>
<h3>Defaulting to any Inside Generic Functions</h3>
<p>If you have a generic <code>T</code> and you cast to <code>any</code> inside the function body, you've broken the type chain. The caller gets <code>any</code> back even though the signature promised <code>T</code>. Use type guards or assertions against specific types instead.</p>
<h3>Overusing Generics</h3>
<p>Not everything needs to be generic. Add generics when you actually need to preserve the relationship between input and output types, or when you need to work with multiple types in a uniform way.</p>
<h3>Forgetting That Inference Is Your Friend</h3>
<p>You rarely need to write type parameters explicitly. TypeScript infers <code>T</code> and <code>K</code> from the arguments automatically. Write out type parameters explicitly only when inference fails or when you want to be intentional.</p>

<h2>Where to Go from Here</h2>
<p>The TypeScript handbook's section on generics is actually good once you have the foundation. The utility types section (<code>Partial</code>, <code>Required</code>, <code>Pick</code>, <code>Omit</code>, <code>Extract</code>, <code>Exclude</code>) is worth reading through — all of them are implemented with the patterns described above.</p>
<p>The <code>type-fest</code> library on GitHub is a collection of utility types with readable source code. Every type in there is an applied lesson in what generics can do. Generics stopped feeling like magic once I understood that TypeScript is just carrying information forward — from where a value enters a function to where it exits.</p>
`.trim()

// ---------------------------------------------------------------------------
// HTML content for best-5-inch-build-2024
// ---------------------------------------------------------------------------
const fpvBuildHtml = `
<h2>Why 5-Inch</h2>
<p>The short answer is physics. A 5-inch prop moves significantly more air than a 3-inch prop, which means more thrust, more efficiency at mid-throttle, and a different feel in the air entirely. With a decent motor and a stiff frame, you get snappy response without the twitchiness of a lighter micro.</p>
<p>The trade-offs are real though. A 5-inch needs a 4S or 6S battery that's big enough to not sag under load. Crashes cost more, both in parts and in pride when it happens in front of people. And you need more space. The parks I used to fly in Semarang suddenly felt a lot smaller.</p>
<p>For freestyle specifically, 5-inch is still the standard. The physics work in your favor: you can generate enough speed for real flow, hold momentum through direction changes, and recover from mistakes before the ground gets involved.</p>

<h2>The Parts List</h2>
<p>I spent about two weeks researching this before committing to anything. A lot of time on RCGroups, some time on Indonesian FPV communities on Facebook and Telegram, and a lot of cross-checking reviews.</p>
<table>
  <thead>
    <tr>
      <th>Component</th>
      <th>Part</th>
      <th>Price (approx.)</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Frame</td>
      <td>IFlight Nazgul Evoque F5 V2</td>
      <td>Rp 850.000</td>
    </tr>
    <tr>
      <td>Motors</td>
      <td>Emax Eco II 2306 2400KV (x4)</td>
      <td>Rp 720.000</td>
    </tr>
    <tr>
      <td>ESC</td>
      <td>Diatone Mamba F55 55A 4-in-1</td>
      <td>Rp 650.000</td>
    </tr>
    <tr>
      <td>Flight Controller</td>
      <td>Diatone Mamba F405 MK3</td>
      <td>Rp 580.000</td>
    </tr>
    <tr>
      <td>Camera</td>
      <td>Runcam Racer Nano 4</td>
      <td>Rp 420.000</td>
    </tr>
    <tr>
      <td>VTX</td>
      <td>Rush Tank Solo</td>
      <td>Rp 380.000</td>
    </tr>
    <tr>
      <td>Props</td>
      <td>HQProp 5.1x4.1x3 (multipack)</td>
      <td>Rp 180.000</td>
    </tr>
    <tr>
      <td>Receiver</td>
      <td>ExpressLRS ELRS EP2</td>
      <td>Rp 280.000</td>
    </tr>
    <tr>
      <td>Battery</td>
      <td>CNHL Black Series 4S 1500mAh</td>
      <td>Rp 320.000</td>
    </tr>
  </tbody>
</table>
<p>Total was around Rp 4.38 juta before shipping. Most of this came from Tokopedia — there are a few reliable stores there (Hobby King Indonesia, RC Hobby, and a couple of smaller sellers) that stock genuine parts. I got burned once by a fake ESC two years ago, so now I'm careful about checking seller ratings and reading the comments.</p>

<h3>Why These Motors</h3>
<p>The Emax Eco II 2306 in 2400KV is a well-regarded mid-range motor that punches above its price. I considered the T-Motor F40 Pro IV but the price difference for a first 5-inch build wasn't justified — if I crash and trash a motor, I'd rather it be a Rp 180k motor than a Rp 300k one.</p>
<p>2400KV on 4S lands you in a good efficiency range for freestyle. High enough for snap, not so high that you're cooking the motors at mid-throttle.</p>

<h3>The FC/ESC Stack Choice</h3>
<p>The Diatone Mamba stack has a good reputation in the freestyle community and the pinout documentation is actually useful. The F55 55A ESC has enough headroom for 2306 motors — you're probably not pulling more than 30A sustained on 4S with this setup, so 55A gives you comfortable headroom for peak draws.</p>

<h2>The Build Process</h2>
<h3>Stack Assembly</h3>
<p>I started with the FC and ESC stack because getting those wired wrong is the most expensive possible mistake. I bench-tested the ESC before mounting it — just power it up, verify the LEDs come on, and confirm it talks to the FC over the UART you've assigned.</p>
<p>The Mamba stack mounts on 20mm standoffs. I used rubber grommets on all four corners. Vibration isolation on the FC matters because the gyro is sitting right there — hard mounting transmits frame vibration directly to the sensor and your PID tune ends up fighting noise rather than real motion.</p>
<blockquote><p><strong>Warning:</strong> When soldering the battery lead to the ESC power pads, use a proper iron temperature (around 380°C) and work fast. These pads are large and want heat, but if you leave the iron on too long you'll lift the pad off the board. I learned this the hard way on my second ESC build — I reflowed a cold joint and held the iron too long, lifting one pad completely. Had to bridge it with a wire, which worked, but it's a stressful fix. Get the solder flowing in 2-3 seconds and move on. Flux helps enormously here.</p></blockquote>

<h3>Motor Wiring</h3>
<p>5-inch motors come with long leads — usually 15–20cm — and you'll need to cut them down. I left about 6cm from the motor bell to the ESC pad. Too long and you have ugly wire loops that can catch props; too short and you can't reach the pads without stressing the motor lead solder joints.</p>
<p>Motor direction matters for flight controller configuration. On a standard X-frame in Betaflight, motors 1 and 4 spin one direction, 2 and 3 the other. I physically swap two wires on the motor lead to reverse direction rather than using BLHeli to change it in software — personal preference, either method works.</p>

<h3>Camera and VTX</h3>
<p>The Runcam Racer Nano 4 is a small analog camera with a wide angle lens that works well in bright outdoor conditions. It runs on 5V from the FC's regulated output. The VTX (Rush Tank Solo) runs directly off battery voltage — make sure you're using the ESC's battery output pad, not the 5V rail, for the VTX.</p>
<p>I tuned the VTX power output to 200mW for local flying. In a wide-open field like Manyaran you could go higher, but 200mW is plenty and generates less heat in the VTX.</p>

<h2>Betaflight Configuration</h2>
<p>After the physical build was done and everything passed a smoke test, I moved to Betaflight configuration. I'm running Betaflight 4.4.x on the Mamba F405.</p>
<p><strong>Rates:</strong> I run a fairly conservative rate setup because I'm still developing muscle memory on 5-inch. Roll 650, pitch 600, yaw 450 degrees per second max. Expo at 0.58 on all axes. This keeps the sticks feeling responsive without being twitchy.</p>
<p><strong>Filtering:</strong> The default RPM filter settings in 4.4 are reasonable. I enabled bidirectional DSHOT (DSHOT600) so the ESC can report RPM back to the FC, which makes the RPM filter actually work. This is worth doing — it takes motor noise out of the gyro signal before PIDs even see it.</p>
<p><strong>PIDs:</strong> I started with the default PIDs for a 5-inch and tuned from there. On this frame with these motors, I reduced P on pitch slightly (from 55 to 47) because I was seeing some oscillation on hard throttle punch-outs.</p>
<p><strong>Blackbox:</strong> I enabled blackbox logging to an SD card. If you're going to tune, you need data. The Betaflight blackbox explorer tool (free, browser-based) lets you look at gyro traces, PID output, and motor signals.</p>

<h2>First Flight: Manyaran</h2>
<p>Manyaran is an open field area on the west side of Semarang, near the housing developments off Jalan Manyaran. It's not officially designated for anything, which means you're sharing the space with people flying kites, kids playing football, and the occasional confused bystander who wants to know if your drone can take their photo.</p>
<p>I ran through arm-disarm tests, motor spin direction verification, and a hover test at low throttle before committing to any actual flying. The hover test is important on a new build — you're confirming the quad doesn't want to drift aggressively in any direction, that control inputs feel predictable, and that nothing starts smoking.</p>
<p>First real flight was embarrassing. I've been on 3-inch gear for long enough that my throttle management was completely miscalibrated. I hammered the throttle coming out of a low dive and punched the quad straight up to maybe 40 meters before I recovered. On a 3-inch, that same input would have produced a fraction of the velocity.</p>
<p>By the third pack I was starting to feel the frame. The Nazgul Evoque is notably stiff — there's a directness to the inputs that smaller frames don't have. When I roll hard, the entire quad commits. It took most of that session to stop fighting it and start working with it.</p>

<h2>What I'd Change</h2>
<p>The camera is my weak point right now. The Runcam Racer Nano 4 is fine but the dynamic range in mixed light — afternoon sun with shadows — is limiting. I'm looking at the Caddx Ratel 2 as an upgrade.</p>
<p>I'd also add a GPS in the next revision, not for autonomous flight but for rescue mode. Flying over an area where you could lose the quad in tall grass and never find it again makes you nervous. A GPS that can return the quad to launch point on signal loss is practical insurance.</p>

<h2>Final Thoughts</h2>
<p>Building your own FPV quad is genuinely satisfying in a way that flying a prebuilt isn't. You understand every decision. When something goes wrong, you have a much better idea of where to look. And when it goes right — when you nail a line through a gap and the quad does exactly what you intended — there's a particular satisfaction in knowing you built the thing that just did that.</p>
<p>If you're in Semarang and thinking about getting into FPV or moving up to 5-inch, there's a small community here. Ask around in the Indonesian FPV groups on Facebook — there are people who fly regularly around the west side of the city, and flying with experienced pilots on your first few 5-inch packs will save you a lot of expensive crashes.</p>
`.trim()

// ---------------------------------------------------------------------------
// Seed function
// ---------------------------------------------------------------------------
async function main() {
  const PROGRAMMING_CATEGORY_ID = "cmp3giwj90000sgud4n8nmay9"
  const FPV_CATEGORY_ID = "cmp3giwnq0001sgud92upzrnd"

  // --- Article 1: TypeScript Generics ---
  const post1 = await prisma.post.upsert({
    where: { slug: "mastering-typescript-generics" },
    update: {
      title: "Mastering TypeScript Generics: From Confused to Confident",
      excerpt:
        "Generics were the thing I kept skipping in the TypeScript docs. Then I spent two hours fighting the compiler on a real project and finally understood why they matter. Here's everything I wish someone had told me.",
      content: typescriptGenericsHtml,
      author: "PakdeKun",
      categoryId: PROGRAMMING_CATEGORY_ID,
      published: true,
      publishedAt: new Date("2024-11-15T00:00:00.000Z"),
      readTime: 8,
      featured: true,
      tags: {
        set: [],
        connectOrCreate: [
          { where: { name: "TypeScript" }, create: { name: "TypeScript" } },
          { where: { name: "Generics" }, create: { name: "Generics" } },
          { where: { name: "Web Development" }, create: { name: "Web Development" } },
          { where: { name: "Type Safety" }, create: { name: "Type Safety" } },
        ],
      },
    },
    create: {
      slug: "mastering-typescript-generics",
      title: "Mastering TypeScript Generics: From Confused to Confident",
      excerpt:
        "Generics were the thing I kept skipping in the TypeScript docs. Then I spent two hours fighting the compiler on a real project and finally understood why they matter. Here's everything I wish someone had told me.",
      content: typescriptGenericsHtml,
      author: "PakdeKun",
      categoryId: PROGRAMMING_CATEGORY_ID,
      published: true,
      publishedAt: new Date("2024-11-15T00:00:00.000Z"),
      readTime: 8,
      featured: true,
      tags: {
        connectOrCreate: [
          { where: { name: "TypeScript" }, create: { name: "TypeScript" } },
          { where: { name: "Generics" }, create: { name: "Generics" } },
          { where: { name: "Web Development" }, create: { name: "Web Development" } },
          { where: { name: "Type Safety" }, create: { name: "Type Safety" } },
        ],
      },
    },
  })

  console.log(`Upserted post: ${post1.slug} (id: ${post1.id})`)

  // --- Article 2: Best 5-Inch FPV Build ---
  const post2 = await prisma.post.upsert({
    where: { slug: "best-5-inch-build-2024" },
    update: {
      title: "My Best 5-Inch FPV Build of 2024: Parts, Process, and What Actually Went Wrong",
      excerpt:
        "After two years of flying 3-inch whoops and toothpicks, I finally committed to a proper 5-inch freestyle build. Here's the full parts list, the build process, and the honest account of what went sideways along the way.",
      content: fpvBuildHtml,
      author: "PakdeKun",
      categoryId: FPV_CATEGORY_ID,
      published: true,
      publishedAt: new Date("2024-10-22T00:00:00.000Z"),
      readTime: 12,
      featured: true,
      tags: {
        set: [],
        connectOrCreate: [
          { where: { name: "FPV" }, create: { name: "FPV" } },
          { where: { name: "Build Log" }, create: { name: "Build Log" } },
          { where: { name: "Betaflight" }, create: { name: "Betaflight" } },
          { where: { name: "Freestyle" }, create: { name: "Freestyle" } },
          { where: { name: "5-inch" }, create: { name: "5-inch" } },
        ],
      },
    },
    create: {
      slug: "best-5-inch-build-2024",
      title: "My Best 5-Inch FPV Build of 2024: Parts, Process, and What Actually Went Wrong",
      excerpt:
        "After two years of flying 3-inch whoops and toothpicks, I finally committed to a proper 5-inch freestyle build. Here's the full parts list, the build process, and the honest account of what went sideways along the way.",
      content: fpvBuildHtml,
      author: "PakdeKun",
      categoryId: FPV_CATEGORY_ID,
      published: true,
      publishedAt: new Date("2024-10-22T00:00:00.000Z"),
      readTime: 12,
      featured: true,
      tags: {
        connectOrCreate: [
          { where: { name: "FPV" }, create: { name: "FPV" } },
          { where: { name: "Build Log" }, create: { name: "Build Log" } },
          { where: { name: "Betaflight" }, create: { name: "Betaflight" } },
          { where: { name: "Freestyle" }, create: { name: "Freestyle" } },
          { where: { name: "5-inch" }, create: { name: "5-inch" } },
        ],
      },
    },
  })

  console.log(`Upserted post: ${post2.slug} (id: ${post2.id})`)
  console.log("Done.")
}

main()
  .catch((err) => {
    console.error("Seed error:", err)
    process.exit(1)
  })
  .finally(() => prisma.$disconnect())
