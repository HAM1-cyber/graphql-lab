const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const { buildSchema } = require('graphql');
const cors = require('cors');

const app = express();

app.use(cors());

// Sample products
let products = [
  { id: 1, name: 'Laptop', price: 120000 },
  { id: 2, name: 'Mobile', price: 50000 }
];

// GraphQL Schema
const schema = buildSchema(`
  type Product {
    id: Int
    name: String
    price: Float
  }

  type Query {
    products: [Product]
  }

  type Mutation {
    addProduct(name: String, price: Float): Product
  }
`);

// Resolvers
const root = {

  // Get all products
  products: () => products,

  // Add new product
  addProduct: ({ name, price }) => {
    const newProduct = {
      id: products.length + 1,
      name,
      price
    };

    products.push(newProduct);

    return newProduct;
  }
};

// GraphQL API
app.use('/graphql', graphqlHTTP({
  schema: schema,
  rootValue: root,
  graphiql: true
}));

// Start server
app.listen(5000, () => {
  console.log('GraphQL API running at http://localhost:5000/graphql');
});