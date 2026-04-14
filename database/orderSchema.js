db.createCollection("foodOrders", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: [
        "orderID",
        "orderItems",
        "orderPrice",
        "paymentMode",
        "orderLocation",
        "orderStatus",
      ],
      properties: {
        orderID: { bsonType: "number" },
        orderItems: { bsonType: "array", items: { bsonType: "object" } },
        orderPrice: { bsonType: "number" },
        paymentMode: { bsonType: "string", enum: ["payOnDelivery"] },
        orderLocation: { bsonType: "string" },
        orderStatus: {
          bsonType: "string",
          enum: ["pending", "accepted", "rejected", "delivered"],
        },
      },
    },
  },
});



db.runCommand({
  collMod : "foodOrders",
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: [
        "orderID",
        "orderItems",
        "orderPrice",
        "paymentMode",
        "orderLocation",
        "landMark",
        "orderStatus",
      ],
      properties: {
        orderID: { bsonType: "string" },
        orderItems: { bsonType: "array", items: { bsonType: "object" } },
        orderPrice: { bsonType: "number" },
        paymentMode: { bsonType: "string", enum: ["payOnDelivery"] },
        orderLocation: { bsonType: "string" },
        landMark : {bsonType: "string"},
        orderStatus: {
          bsonType: "string",
          enum: ["pending", "accepted", "rejected", "delivered"],
        },
      },
    },
  },
});
