import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const apiSlice = createApi({
    reducerPath: 'api',
    baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
    tagTypes: ['Events'],
    endpoints: (builder) => ({
        getEvents: builder.query({
            query: () => '/organizer/events',
            providesTags: ['Events'],
        }),
        createEvent: builder.mutation({
            query: (newEvent) => ({
                url: '/organizer/events',
                method: 'POST',
                body: newEvent,
            }),
            invalidatesTags: ['Events'],
        }),
    }),
});

export const { useGetEventsQuery, useCreateEventMutation } = apiSlice;
