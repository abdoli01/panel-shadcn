import { configureStore } from "@reduxjs/toolkit"
import { baseApi } from "@/services/api"
import { setupListeners } from "@reduxjs/toolkit/query";

export const store = configureStore({
    reducer: {
        [baseApi.reducerPath]: baseApi.reducer,
    },
    middleware: (getDefault) =>
        getDefault().concat(baseApi.middleware),
})
setupListeners(store.dispatch);

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
