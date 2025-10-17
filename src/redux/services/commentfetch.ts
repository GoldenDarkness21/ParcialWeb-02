import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const commentApi : createApi({
  reducerPath: "commentApi",
  baseQuery: fetchBaseQuery({ baseUrl: 'https://jsonplaceholder.typicode.com/posts/1/comments' }),
  endpoints: (builder) => ({
    getCommentsId : builder.query({
      query: (id) => `/${id}`,
    }),
    getCommentsName : builder.query({
      query: (name) => `/${name}`,
    }),
    getCommentsEmail : builder.query({
      query: (email) => `/${email}`,
    }),
    getCommentsBody : builder.query({
      query: (body) => `/${body}`,
    })
  })

});