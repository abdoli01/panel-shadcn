import { useGetPostsQuery } from "@/services/posts.api"
import { Card, CardHeader, CardContent } from "@/components/ui/card";
function Posts() {
    const { data, isLoading, error } = useGetPostsQuery(undefined, {
        refetchOnFocus: true, // اینجا مجاز هست
        refetchOnReconnect: true,
    })

    if (isLoading) return <p>Loading...</p>
    if (error) return <p>Error loading posts</p>
    return (
        <div className="p-4">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {data?.map((post: any) => (
                    <Card key={post.id} className="hover:shadow-lg transition-shadow duration-200">
                        <CardHeader>
                            <h3 className="text-lg font-semibold">{post.title}</h3>
                        </CardHeader>
                        <CardContent>
                            <p className="text-gray-600">{post.body}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}

export default Posts;