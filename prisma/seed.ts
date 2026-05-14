import { PrismaClient } from "@prisma/client"
import { PrismaPg } from "@prisma/adapter-pg"

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
})

const prisma = new PrismaClient({ adapter })

async function main() {
  const programming = await prisma.category.upsert({
    where: { slug: "programming" },
    update: {},
    create: {
      slug: "programming",
      name: "Programming",
      description:
        "Web development, backend engineering, tooling, open source, and debugging stories from the terminal.",
      accentColor: "#58A6FF",
    },
  })

  const fpv = await prisma.category.upsert({
    where: { slug: "fpv" },
    update: {},
    create: {
      slug: "fpv",
      name: "FPV",
      description:
        "Drone builds, Betaflight tuning, component reviews, and flight notes from Semarang and beyond.",
      accentColor: "#3DDBD9",
    },
  })

  console.log("Seeded categories:", { programming: programming.id, fpv: fpv.id })
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect())
