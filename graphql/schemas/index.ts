import { gql } from "graphql-tag";

export const typeDefs = gql`
type Task {
    _id: ID!,
    taskName: String!,
    description: String!,
    isDone: Boolean!,
    priority: Int!,
    tags: [String!]!,
    userId:ID!,
    createdAt: String,
    updatedAt: String,
}

input CreateTaskInput {
    taskName: String!,
    description: String!,
    priority: Int!,
    tags: [String!]!,
    userId:ID!,
}

input UpdateTaskInput{
    taskId: ID!,
    taskName: String,
    description:String,
    priority:Int,
    tags: [String!],
    isDone: Boolean,  
    userId: String
}

type Query{
    getUserActiveTasksLists(userId: String!): [Task!]!
    getUserDoneTasksLists(userId: String!): [Task!]!
}

type Mutation{
    createTask(input: CreateTaskInput!): Task!
    updateTask(input: UpdateTaskInput!): Task!
}
`