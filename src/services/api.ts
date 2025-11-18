import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"
import axios from "axios"

// axios instance (برای interceptor)
export const axiosInstance = axios.create({
    baseURL: "https://jsonplaceholder.typicode.com",
})

axiosInstance.interceptors.request.use((config) => {
    const token = localStorage.getItem("token")
    if (token) config.headers.Authorization = `Bearer ${token}`
    return config
})

// RTK Query base
export const baseApi = createApi({
    reducerPath: "api",
    baseQuery: fetchBaseQuery({
        baseUrl: "https://jsonplaceholder.typicode.com",
        prepareHeaders(headers) {
            const token = localStorage.getItem("token")
            if (token) headers.set("Authorization", `Bearer ${token}`)
            return headers
        },
    }),
    tagTypes: ["Auth", "Users","POSTS"],
    endpoints: () => ({}),
})
