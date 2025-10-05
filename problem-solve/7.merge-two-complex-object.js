// merge two complex object

const obj1 = {
  id: 101,
  name: "Tanjila Akter",
  email: "tanjila@example.com",
  phone: null,
  address: {
    city: "Dhaka",
    country: "Bangladesh",
  },
  skills: ["JavaScript", "React.js"],
  projects: [{ title: "Fanverse", isDeployed: true }],
};

const obj2 = {
  id: 1, // conflict → obj2 value overwrite korbe
  profile: {
    email: "tanjila@example.com",
    contact: { altPhone: null },
  },
  skills: ["Next.js", "Node.js"], // merge with obj1.skills
  projects: [{ title: "SheCooks BD", isDeployed: false }],
};

const mergeObjects = (o1, o2) => {
  const tempObject = { ...o1 };
  const objectTwoKeys = Object.keys(o2);

  for (let key of objectTwoKeys) {
    const value1 = tempObject[key];
    const value2 = o2[key];

    if (Array.isArray(value1) && Array.isArray(value2)) {
      // merge array
      tempObject[key] = [...value1, ...value2];
    } else if (
      typeof value1 === "object" &&
      typeof value2 === "object" &&
      value1 !== null &&
      value2 !== null
    ) {
      // merge object
      tempObject[key] = mergeObjects(value1, value2);
    } else {
      // overwrite by obj2 value
      tempObject[key] = value2;
    }
  }
  return tempObject;
};

const mergedObject = mergeObjects(obj1, obj2);
console.log(mergedObject);
