import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database...");

  // Create categories
  const categories = await Promise.all([
    prisma.category.upsert({
      where: { slug: "yarn" },
      update: {},
      create: {
        name: "Yarn",
        slug: "yarn",
        description: "Premium yarns for knitting, crocheting, and weaving",
      },
    }),
    prisma.category.upsert({
      where: { slug: "fabric" },
      update: {},
      create: {
        name: "Fabric",
        slug: "fabric",
        description: "Quality fabrics for sewing, quilting, and crafting",
      },
    }),
    prisma.category.upsert({
      where: { slug: "beads-jewelry" },
      update: {},
      create: {
        name: "Beads & Jewelry",
        slug: "beads-jewelry",
        description: "Beads, findings, and jewelry-making supplies",
      },
    }),
    prisma.category.upsert({
      where: { slug: "tools" },
      update: {},
      create: {
        name: "Tools",
        slug: "tools",
        description: "Essential crafting tools and equipment",
      },
    }),
    prisma.category.upsert({
      where: { slug: "paper-stationery" },
      update: {},
      create: {
        name: "Paper & Stationery",
        slug: "paper-stationery",
        description: "Specialty papers, cards, and stationery supplies",
      },
    }),
  ]);

  const [yarn, fabric, beads, tools, paper] = categories;

  // Create products
  const products = [
    {
      name: "Merino Wool Blend Yarn",
      slug: "merino-wool-blend-yarn",
      description:
        "Luxuriously soft merino wool blend, perfect for sweaters, scarves, and blankets. Each skein is 200 yards of medium-weight yarn with excellent stitch definition. Machine washable for easy care.",
      price: 14.99,
      stock: 85,
      featured: true,
      categoryId: yarn.id,
      imageUrl: "https://images.unsplash.com/photo-1582582494705-f8ce0b0c24f0?w=600",
    },
    {
      name: "Cotton Bamboo Yarn",
      slug: "cotton-bamboo-yarn",
      description:
        "A silky blend of cotton and bamboo fibers. Ideal for lightweight garments, baby items, and summer projects. Naturally hypoallergenic and breathable. 175 yards per skein.",
      price: 9.49,
      stock: 120,
      featured: false,
      categoryId: yarn.id,
      imageUrl: null,
    },
    {
      name: "Chunky Alpaca Yarn",
      slug: "chunky-alpaca-yarn",
      description:
        "Super-bulky alpaca yarn that knits up quickly for cozy winter accessories. Incredibly warm and lightweight. Each skein is 110 yards of pure softness.",
      price: 22.99,
      stock: 45,
      featured: true,
      categoryId: yarn.id,
      imageUrl: null,
    },
    {
      name: "Organic Linen Fabric",
      slug: "organic-linen-fabric",
      description:
        "Certified organic linen fabric, pre-washed for minimal shrinkage. Perfect for garments, table linens, and home decor. 54 inches wide, sold by the yard.",
      price: 18.50,
      stock: 60,
      featured: true,
      categoryId: fabric.id,
      imageUrl: null,
    },
    {
      name: "Japanese Cotton Print",
      slug: "japanese-cotton-print",
      description:
        "Premium Japanese cotton with traditional geometric patterns. Excellent for quilting, garment sewing, and accessories. 44 inches wide.",
      price: 15.99,
      stock: 35,
      featured: false,
      categoryId: fabric.id,
      imageUrl: null,
    },
    {
      name: "Silk Dupioni Fabric",
      slug: "silk-dupioni-fabric",
      description:
        "Rich silk dupioni with a beautiful natural texture. Available in deep jewel tones. Ideal for special occasion garments, pillows, and decor. 45 inches wide.",
      price: 28.99,
      stock: 25,
      featured: false,
      categoryId: fabric.id,
      imageUrl: null,
    },
    {
      name: "Czech Glass Bead Mix",
      slug: "czech-glass-bead-mix",
      description:
        "Assorted Czech glass beads in coordinated color palettes. Mix includes rounds, drops, and faceted shapes. Approximately 200 beads per pack.",
      price: 12.99,
      stock: 95,
      featured: false,
      categoryId: beads.id,
      imageUrl: null,
    },
    {
      name: "Sterling Silver Findings Kit",
      slug: "sterling-silver-findings-kit",
      description:
        "Complete kit of sterling silver jewelry findings. Includes clasps, ear wires, jump rings, head pins, and crimp beads. Over 150 pieces.",
      price: 34.99,
      stock: 40,
      featured: true,
      categoryId: beads.id,
      imageUrl: null,
    },
    {
      name: "Seed Bead Collection",
      slug: "seed-bead-collection",
      description:
        "Japanese Miyuki seed beads in size 11/0. Set of 24 colors with storage case. Uniform shape for even beadwork and loom weaving.",
      price: 42.99,
      stock: 30,
      featured: false,
      categoryId: beads.id,
      imageUrl: null,
    },
    {
      name: "Ergonomic Crochet Hook Set",
      slug: "ergonomic-crochet-hook-set",
      description:
        "Set of 12 ergonomic crochet hooks with soft-grip handles. Sizes range from 2mm to 10mm. Includes zippered travel case with stitch markers.",
      price: 29.99,
      stock: 55,
      featured: true,
      categoryId: tools.id,
      imageUrl: null,
    },
    {
      name: "Rotary Cutter and Mat Set",
      slug: "rotary-cutter-mat-set",
      description:
        "Professional rotary cutting set with 45mm cutter, self-healing cutting mat (24x36 inches), and clear acrylic ruler. Perfect for quilting and fabric cutting.",
      price: 54.99,
      stock: 20,
      featured: false,
      categoryId: tools.id,
      imageUrl: null,
    },
    {
      name: "Jewelry Plier Set",
      slug: "jewelry-plier-set",
      description:
        "Professional-grade set of 5 jewelry pliers: round nose, chain nose, flat nose, bent nose, and wire cutters. Comfortable spring-loaded handles.",
      price: 38.99,
      stock: 35,
      featured: false,
      categoryId: tools.id,
      imageUrl: null,
    },
    {
      name: "Handmade Paper Variety Pack",
      slug: "handmade-paper-variety-pack",
      description:
        "Collection of 30 sheets of handmade papers from around the world. Includes mulberry, lokta, and cotton rag papers in assorted textures and colors. 8.5x11 inches.",
      price: 24.99,
      stock: 50,
      featured: false,
      categoryId: paper.id,
      imageUrl: null,
    },
    {
      name: "Calligraphy Starter Kit",
      slug: "calligraphy-starter-kit",
      description:
        "Everything needed to begin calligraphy. Includes 3 nib holders, 6 nibs, ink, practice sheets, and instruction booklet. Suitable for pointed pen and broad edge styles.",
      price: 32.99,
      stock: 40,
      featured: true,
      categoryId: paper.id,
      imageUrl: null,
    },
  ];

  for (const product of products) {
    await prisma.product.upsert({
      where: { slug: product.slug },
      update: {},
      create: product,
    });
  }

  // Create delivery agents
  const agents = [
    {
      name: "Sarah Mitchell",
      email: "sarah.mitchell@craftsupply.com",
      phone: "(555) 234-5678",
      available: true,
    },
    {
      name: "James Rodriguez",
      email: "james.rodriguez@craftsupply.com",
      phone: "(555) 345-6789",
      available: true,
    },
    {
      name: "Emily Chen",
      email: "emily.chen@craftsupply.com",
      phone: "(555) 456-7890",
      available: true,
    },
  ];

  for (const agent of agents) {
    await prisma.deliveryAgent.upsert({
      where: { email: agent.email },
      update: {},
      create: agent,
    });
  }

  console.log("Seeding complete.");
  console.log(`  Categories: ${categories.length}`);
  console.log(`  Products: ${products.length}`);
  console.log(`  Delivery Agents: ${agents.length}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
