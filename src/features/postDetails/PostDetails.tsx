import { useQuery } from '@tanstack/react-query';
import { useParams } from 'react-router-dom';
import { getPostDetails } from './apis/get-post-details';
import FeedItem from '../Feed/Components/FeedItem';
import { Spinner } from "flowbite-react";
export default function PostDetails() {


    const { id } = useParams()

    const { data, isLoading } = useQuery({ queryKey: [`postDetils`, id], queryFn: () => getPostDetails(id!) })


    if (isLoading)
        return (
            <div className="flex justify-center py-20">
                <Spinner size="xl" />
            </div>
        );

    const post = data?.data?.post;
    if (!post) return <p className="py-10 text-center text-slate-500">Post not found</p>;

    return (
        <div className="mx-auto max-w-2xl py-6">
            <FeedItem postCard={post} />
        </div>
    )
}
