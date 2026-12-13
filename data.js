// All editable portfolio copy lives here.
window.portfolioData = {
  profile: {
    firstName: "Rutuja",
    lastName: "Guldagad",
    role: "Blockchain Developer",
    specialty: "BLOCKCHAIN DEVELOPER",
    location: "HYDERABAD, IN",
    tagline: "I build smart contracts and Layer 1 blockchain infrastructure.",
    introduction: "Building dependable on-chain systems, from protocol-level infrastructure to products people use.",
    availability: "Available for select opportunities"
  },
  about: {
    kicker: "A LITTLE ABOUT ME",
    heading: "Engineering the <em>next layer.</em>",
    paragraphs: [
      "I’m a blockchain developer with 2+ years of experience building smart contracts and production blockchain infrastructure across Ethereum, BNB Smart Chain, Solana, TON and Cosmos.",
      "I’ve led development of a Cosmos SDK Layer 1 blockchain, a Golang indexer and a blockchain explorer. Across 10+ projects, I’ve worked on DeFi staking, flash loans, NFT marketplaces and bridges, and real-world asset tokenization."
    ],
    facts: [
      { value: "2+", label: "Years building" },
      { value: "10+", label: "Projects delivered" },
      { value: "5", label: "Ecosystems explored" }
    ]
  },
  skills: [
    { title: "Smart contracts", icon: "{ }", items: ["Solidity", "Tact", "Hardhat", "Foundry", "OpenZeppelin", "Ethers.js"] },
    { title: "Blockchain", icon: "◈", items: ["Cosmos SDK", "CosmWasm", "IBC", "LayerZero", "The Graph", "Hyperledger Fabric"] },
    { title: "Languages", icon: "</>", items: ["Go", "JavaScript", "SQL"] },
    { title: "Backend & frontend", icon: "↔", items: ["Node.js", "Express.js", "React", "REST", "GraphQL", "gRPC", "PostgreSQL", "MongoDB"] },
    { title: "DevOps", icon: "⌘", items: ["Git", "GitHub Actions", "Docker", "CI/CD"] }
  ],
  experience: [
    {
      role: "Blockchain Developer",
      company: "Jaisvik Software Solutions",
      location: "Hyderabad, India",
      dates: "Nov 2025 — Present",
      current: true,
      details: [
        "Building a Cosmos SDK Layer 1 with custom Go modules for staking, governance and token economics.",
        "Integrating IBC and CosmWasm; developing a Golang indexer backed by PostgreSQL with REST, gRPC and GraphQL APIs.",
        "Developing a blockchain explorer and streamlining CI/CD with GitHub Actions and Docker."
      ],
      tags: ["Cosmos SDK", "Go", "IBC", "PostgreSQL", "Docker"]
    },
    {
      role: "Freelance Smart Contract Developer",
      company: "Independent",
      location: "Remote",
      dates: "Jul 2026 — Present",
      current: true,
      details: [
        "Developing smart contracts for the TRDO fundraising platform."
      ],
      tags: ["Solidity", "Fundraising"]
    },
    {
      role: "Freelance Blockchain Developer",
      company: "Independent",
      location: "Remote",
      dates: "Aug 2025 — Dec 2025",
      details: [
        "Built the WFE token and staking platform.",
        "Developed the Koknizz e-commerce website."
      ],
      tags: ["Smart contracts", "Staking", "E-commerce"]
    },
    {
      role: "Blockchain Developer",
      company: "Codetentacles Technologies",
      location: "Pune, India",
      dates: "Apr 2024 — Aug 2025",
      details: [
        "Contributed to six blockchain projects, including a LayerZero-powered NFT bridge.",
        "Delivered five third-party integrations and built subgraphs with The Graph."
      ],
      tags: ["LayerZero", "The Graph", "NFTs", "Integrations"]
    }
  ],
  projects: [
    {
      title: "Cosmos SDK Layer 1",
      subtitle: "Chain · Indexer · Explorer",
      description: "A Layer 1 chain with custom protocol modules, supported by a Go indexer and a dedicated blockchain explorer.",
      tags: ["Cosmos SDK", "Go", "IBC", "PostgreSQL"],
      featured: true,
      links: [
        { label: "GitHub", href: "https://github.com/rutu-droid/jaimax-chain-main" }
      ]
    },
    {
      title: "WFE Token",
      subtitle: "Token & staking platform",
      description: "A token and staking experience, taking users from on-chain participation through to rewards.",
      tags: ["Solidity", "Staking", "Web3"],
      links: [
        { label: "Contract repo", href: "https://github.com/rutu-droid/presale-contract" },
        { label: "Website code", href: "https://github.com/rutu-droid/WalkForEarning" },
        { label: "Polygon contract", href: "https://polygonscan.com/address/0xD88860436B0a41Bf6E46aAC1263b5E6fcB71FCCd" }
      ]
    },
    {
      title: "TDRO Fundraising",
      subtitle: "Fundraising platform contracts",
      description: "Smart contracts for a fundraising platform, designed to support transparent on-chain participation.",
      tags: ["Smart contracts", "Fundraising"],
      links: [
        { label: "GitHub", href: "https://github.com/rahulchavan424/tdro-contracts" },
        { label: "Live demo", href: "https://testnet.tdro.net/" }
      ]
    },
    {
      title: "Intrana",
      subtitle: "NFT marketplace",
      description: "An NFT marketplace project bringing digital collectibles and blockchain transactions together.",
      tags: ["NFT", "Marketplace", "Web3"],
      links: [
        { label: "Live demo", href: "https://intrana.app/" }
      ]
    },
    {
      title: "RatBits NFT Bridge",
      subtitle: "Cross-chain collectibles",
      description: "An NFT bridge connecting ecosystems with LayerZero messaging for cross-chain transfers.",
      tags: ["LayerZero", "NFT", "Bridge"]
    },
    {
      title: "Veritas Vault App",
      subtitle: "On-chain finance",
      description: "A decentralized finance project built around the Veritas Vault platform.",
      tags: ["DeFi", "Smart contracts"],
      links: [
        { label: "Live demo", href: "https://www.veritasvault.app/" }
      ]
    },
    {
      title: "BNB Rose NFT",
      subtitle: "BNB Smart Chain NFT",
      description: "An NFT project deployed on BNB Smart Chain.",
      tags: ["NFT", "BNB Smart Chain", "Web3"],
      links: [
        {
          label: "BscScan contract",
          address: "0x81bD690a349f00fD2Cc8d65Fb9cF3FcE59EEb970",
          href: "https://bscscan.com/address/0x81bD690a349f00fD2Cc8d65Fb9cF3FcE59EEb970#code"
        }
      ]
    },
    {
      title: "WYSCALE Flash Loan",
      subtitle: "DeFi lending",
      description: "A flash-loan project exploring atomic borrowing flows and composable decentralized finance.",
      tags: ["Flash loans", "DeFi", "Solidity"]
    },
    {
      title: "PiXL RWA",
      subtitle: "RWA launchpad · Plume Network",
      description: "A real-world asset tokenization launchpad deployed on the Plume Network.",
      tags: ["RWA", "Tokenization", "Plume"],
      links: [
        {
          label: "Plume launchpad address",
          address: "0x931Ea1Ea03bE528FE7d2CDf4DbD28F807b667632",
          href: "https://explorer.plume.org/address/0x931Ea1Ea03bE528FE7d2CDf4DbD28F807b667632"
        }
      ]
    },
    {
      title: "Kokniz",
      subtitle: "E-commerce",
      description: "An e-commerce website built to give the Koknizz brand a simple, direct online storefront.",
      tags: ["E-commerce", "Frontend"],
      links: [
        { label: "Website code", href: "https://github.com/rahulchavan424/kokniz" }
      ]
    }
  ],
  education: [
    {
      qualification: "PG Diploma in Fintech and Blockchain Development",
      institution: "C-DAC",
      year: "2023",
      mark: ""
    },
    {
      qualification: "B.E. Information Technology",
      institution: "Savitribai Phule Pune University",
      year: "2022",
      mark: "CGPA 8.17"
    }
  ],
  contact: {
    email: "rutudefi.sm@gmail.com",
    linkedin: "https://linkedin.com/in/rutuja-guldagad",
    github: "",
    location: "Hyderabad, India"
  }
};
