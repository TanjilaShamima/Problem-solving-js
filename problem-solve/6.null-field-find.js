const data = {
  id: 101,
  phone: null,
  profile: {
    email: "tanjila@example.com",
    contact: { altPhone: null },
    socials: [
      { platform: "github", url: "https://github.com" },
      { platform: "twitter", url: null },
    ],
    education: [
      {
        degree: "BSc",
        details: {
          gpa: null,
          courses: ["DSA", null, "OS"],
        },
      },
    ],
  },
  name: "Tanjila Akter",
  age: 28,
  isActive: true,
  email: "tanjila@example.com",
  address: {
    street: "123 Main Street",
    city: "Dhaka",
    postalCode: "1207",
    country: "Bangladesh",
    geo: {
      lat: 23.8103,
      lng: 90.4125,
    },
  },
  skills: [
    "JavaScript",
    "React.js",
    "Next.js",
    "Node.js",
    null,
    {
      backend: ["Node.js", "Express", "MongoDB"],
      frontend: ["React", "TypeScript", "Redux Toolkit"],
    },
  ],
  projects: [
    {
      title: "Fanverse",
      url: "https://fanverse.co",
      tech: ["Next.js", "TypeScript", "Tailwind"],
      isDeployed: true,
    },
    {
      title: "SheCooks BD",
      url: null,
      tech: ["React.js", "Node.js", "MongoDB"],
      isDeployed: false,
    },
  ],
  preferences: {
    theme: "dark",
    language: "en",
    notifications: {
      email: true,
      sms: false,
      push: true,
    },
  },
  orders: [
    {
      orderId: "ORD123",
      amount: 2500.5,
      status: "completed",
      items: [
        { name: "Laptop", qty: 1, price: 2000 },
        { name: "Mouse", qty: 2, price: 250 },
      ],
    },
    {
      orderId: "ORD124",
      amount: null,
      status: "pending",
      items: [],
    },
  ],
  social: {
    linkedin: "https://linkedin.com/in/tanjila",
    github: "https://github.com/TanjilaShamima",
    twitter: null,
  },
  education: [
    {
      degree: "BSc in CSE",
      year: 2019,
      gpa: 3.8,
      courses: ["DSA", "DBMS", "OS", "Networking"],
    },
    {
      degree: "MSc in AI",
      year: null,
      gpa: null,
      courses: [],
    },
  ],
  meta: {
    createdAt: "2025-09-17T10:30:00Z",
    updatedAt: "2025-09-17T11:00:00Z",
    tags: ["developer", "engineer", "mentor"],
  },
};

const findAllNullValue = (input, parentKey = "") => {
  const paths = [];

  if (input === null) {
    paths.push(parentPath || "root");
    return paths;
  }

  if (Array.isArray(input)) {
    for (let i = 0; i < input.length; i++) {
      const tempItem = input[i];
      const newPath = parentKey ? `${parentKey}[${i}]` : `[${i}]`;

      if (tempItem === null) {
        paths.push(newPath);
      } else if (
        (tempItem && typeof tempItem === "object") ||
        Array.isArray(tempItem)
      ) {
        paths.push(...findAllNullValue(tempItem, newPath));
      }
    }
  } else if (typeof input === "object") {
    const allKeys = Object.keys(input);
    // for (let i = 0; i < allKeys.length; i++) {
    //   const key = allKeys[i];
    for (const key of allKeys) {
      const temp = input[key];
      const tempPath = parentKey ? `${parentKey}.${key}` : key;

      if (temp === null) {
        paths.push(tempPath);
      } else if ((temp && typeof temp === "object") || Array.isArray(temp)) {
        paths.push(...findAllNullValue(temp, tempPath));
      }
    }
  }

  return paths;
};

const nullPaths = findAllNullValue(data);
console.log("Paths to null fields:", nullPaths);
// Output:
// Paths to null fields: [
//   'phone',
//   'profile.contact.altPhone',
//   'profile.socials[1].url',
//   'profile.education[0].details.gpa',
//   'profile.education[0].details.courses[1]'
// ];
