db.runCommand({
  collMod: "foodItems",
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["category", "label", "price", "quantity", "timing", "isVeg"],
      properties: {
        category: { bsonType: "string" },
        label: { bsonType: "string" },
        price: { bsonType: "number" },
        quantity: { bsonType: "number" },
        isVeg : { bsonType: "bool" },
        timing: {
          bsonType: "string",
          enum: ["mor", "noon", "night"],
        },
        isOffer: { bsonType: "bool" },
        offerString: {
          bsonType: ["string", "null"],
        },
      },

      oneOf: [
        {
          properties: { isOffer: { enum: [false] } },
        },
        {
          properties: { isOffer: { enum: [true] } },
          required: ["offerString"],
        },
      ],
    },
  },
});

// ✅ Other CONDITION for isoffer and offerString
    // $expr: {
    //   $cond: {
    //     if: { $eq: ["$isOffer", true] },
    //     then: { $ne: ["$offerString", null] },
    //     else: true,
    //   },
    // },
