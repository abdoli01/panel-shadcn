import { baseApi } from "./api"

export const postsApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({

        createPost: builder.mutation({
            query: (body) => ({
                url: "/posts",
                method: "POST",
                body,
            }),
            invalidatesTags: ["POSTS"],
        }),

        getPosts: builder.query({
            query: () => "/posts",
            providesTags: ["POSTS"],
        }),
    }),
})

export const { useCreatePostMutation, useGetPostsQuery } = postsApi
