import { ApolloServer } from "@apollo/server"
import { startStandaloneServer } from "@apollo/server/standalone"
import dotenv from "dotenv"

dotenv.config();

const users = [
    { id: "1", name: "John Doe", age: 30, isMarried: true },
    { id: "2", name: "Jane Smith", age: 26, isMarried: false },
    { id: "3", name: "Alice Johnson", age: 35, isMarried: true },
]

// contains types. uses GraphQL language
const typeDefs = `
    type Query {
        getUsers: [User]
        getUserById(id: ID!): User
    }

    type Mutation {
        createUser(name: String!, age: Int!, isMarried: Boolean!): User
    }

    type User {
        id: ID
        name: String
        age: Int
        isMarried: Boolean
    }
`

// containts resolver functions that either query(fetch) or mutate(create/modify/delete) data.
// All the logic below has to match the types above.
const resolvers = {
    Query: {
        getUsers: () => {
            return users
        },
        // parent allows us to access the parent(in this case Query. But if it was a nested query, we would get the immediate parent).
        // args contain any argument we passed into the query.
        getUserById: (parent, args) => {
            const id = args.id
            return users.find((users) => users.id === id)
        },
    },
    Mutation: {
        createUser: (parent, args) => {
            const { name, age, isMarried } = args
            const newUser = {
                id: (users.length + 1).toString(), name, age, isMarried
            }
            console.log(newUser)
            users.push(newUser)
        }
    }
}

const server = new ApolloServer({
    typeDefs, resolvers
})

const { url } = await startStandaloneServer(server, {
    listen: { port: 4000 }
})

console.log(`Server running at: ${url}`)

//// Query, Mutation
