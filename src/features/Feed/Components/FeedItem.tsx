import {
    IoChatbubbleOutline,
    IoClose,
    IoGlobeOutline,
    IoImageOutline,
    IoRepeat,
    IoShareSocialOutline,
} from "react-icons/io5";
import type { Post } from "../interfaces/feed.interface";
import { timeAgo } from "../../../Utilities/time-ago";
import CreateComment from "../../Comment/Components/CreateComment";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getComments } from "../../Comment/apis/comment.api";
import CommentItem from "../../Comment/Components/CommentItem";
import type { CommentInterface } from "../../Comment/interfaces/comment-item.api";
import { useState } from "react";
import { PiThumbsUp, PiThumbsUpFill } from "react-icons/pi";
import { useNavigate, Link } from "react-router-dom";
import { DecodeFun } from "../../../Utilities/decode-fun";
import DropDownCom from "../../Comment/Components/DropDown";
import { likePost } from "../../posts/apis/post-like.api";
import { toast } from "react-toastify";
import { updatePost } from "../../posts/apis/update-post.api";

export default function FeedItem({ postCard }: { postCard: Post }) {
    const navigate = useNavigate();
    const queryClient = useQueryClient();

    const { data } = useQuery({
        queryKey: ["comments", postCard._id],
        queryFn: () => getComments(postCard._id),
        select(data) {
            return data?.data?.comments;
        },
    });

    const { mutate: mutateLike } = useMutation({
        mutationFn: likePost,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["feed"] });
            queryClient.invalidateQueries({ queryKey: ["myposts"] });
            queryClient.invalidateQueries({ queryKey: ["postDetils", postCard._id] });
        },
    });
    const [isEditingPost, setIsEditingPost] = useState(false);
    const [editBody, setEditBody] = useState(postCard.body || "");
    const [editImage, setEditImage] = useState<File | null>(null);
    const [editImgPreview, setEditImgPreview] = useState<string>(
        postCard.image || "",
    );

    const { mutate: mutateUpdatePost, isPending: isUpdatingPost } = useMutation({
        mutationFn: updatePost,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["feed"] });
            queryClient.invalidateQueries({ queryKey: ["myposts"] });
            queryClient.invalidateQueries({ queryKey: ["postDetils", postCard._id] });

            toast.success("Post updated successfully");
            setIsEditingPost(false);
            setEditImage(null);
        },
        onError: (err: any) => {
            toast.error(err?.response?.data?.message || "Failed to update post");
        },
    });

    const commentArr: CommentInterface[] = data || [];
    const [showComments, setShowComments] = useState<boolean>(false);

    const isPostOwner = postCard.user._id === DecodeFun();
    const currentUserId = DecodeFun();
    const isLiked = !!currentUserId && postCard.likes.includes(currentUserId);

    function likePostFun() {
        mutateLike(postCard._id);
    }

    function toogleComments() {
        setShowComments((prev) => !prev);
    }

    const sortedComments = [...commentArr].sort(
        (a, b) =>
            b.likes.length - a.likes.length ||
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );

    function navigateToProfile() {
        navigate(`/profile/${postCard.user._id}`);
    }

    function handleEditImageChange(e: React.ChangeEvent<HTMLInputElement>) {
        const file = e.target.files?.[0];
        if (!file) return;
        if (editImgPreview.startsWith("blob:")) {
            URL.revokeObjectURL(editImgPreview);
        }
        setEditImage(file);
        setEditImgPreview(URL.createObjectURL(file));
        e.target.value = "";
    }

    function handleRemoveEditImage() {
        if (editImgPreview.startsWith("blob:")) {
            URL.revokeObjectURL(editImgPreview);
        }
        setEditImage(null);
        setEditImgPreview("");
    }

    function handleCancelEdit() {
        if (editImgPreview.startsWith("blob:")) {
            URL.revokeObjectURL(editImgPreview);
        }
        setIsEditingPost(false);
        setEditBody(postCard.body || "");
        setEditImage(null);
        setEditImgPreview(postCard.image || "");
    }

    function handleSavePostEdit(e: React.FormEvent) {
        e.preventDefault();
        if (!editBody.trim() && !editImage && !editImgPreview) return;

        const formData = new FormData();
        if (editBody.trim()) formData.append("body", editBody.trim());
        if (editImage) formData.append("image", editImage);

        mutateUpdatePost({ postId: postCard._id, formData });
    }

    return (
        <div className="mb-5 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="flex items-start justify-between p-4">
                <div className="flex items-center gap-3">
                    <img
                        onClick={navigateToProfile}
                        className="h-11 w-11 cursor-pointer rounded-full object-cover"
                        src={postCard.user.photo}
                        alt={postCard.user.name}
                    />
                    <div>
                        <p
                            onClick={navigateToProfile}
                            className="cursor-pointer text-sm font-bold text-slate-900"
                        >
                            {postCard.user.name}
                        </p>
                        <p
                            onClick={navigateToProfile}
                            className="flex cursor-pointer items-center gap-1.5 text-xs text-slate-500"
                        >
                            <span>@{postCard.user.username}</span>
                            <span>·</span>
                            <span className="font-semibold text-[#00298d]">
                                {timeAgo(postCard.createdAt)}
                            </span>{" "}
                            <span>·</span>
                            <IoGlobeOutline size={13} />
                            <span className="capitalize">{postCard.privacy}</span>
                        </p>
                    </div>
                </div>

                {isPostOwner && (
                    <DropDownCom
                        id={postCard._id}
                        onEdit={() => setIsEditingPost(true)}
                    />
                )}
            </div>

            {isEditingPost ? (
                <form onSubmit={handleSavePostEdit} className="px-4 pb-3">
                    <textarea
                        value={editBody}
                        onChange={(e) => setEditBody(e.target.value)}
                        rows={3}
                        className="w-full resize-none rounded-xl border border-slate-300 bg-slate-50 p-3 text-sm text-slate-900 outline-none focus:border-[#00298d]"
                    />

                    {editImgPreview && (
                        <div className="relative mt-3">
                            <img
                                src={editImgPreview}
                                alt="Edit post preview"
                                className="max-h-96 w-full rounded-xl object-cover"
                            />
                            <button
                                type="button"
                                onClick={handleRemoveEditImage}
                                className="absolute right-3 top-3 cursor-pointer rounded-full bg-black/60 p-1 text-white"
                            >
                                <IoClose size={20} />
                            </button>
                        </div>
                    )}

                    <div className="mt-3 flex items-center justify-between border-t border-slate-200 pt-3">
                        <label className="flex cursor-pointer items-center gap-2 rounded-lg px-3 py-1.5 text-sm font-semibold text-slate-600 hover:bg-slate-100">
                            <IoImageOutline size={20} />
                            Photo
                            <input
                                type="file"
                                accept="image/*"
                                onChange={handleEditImageChange}
                                className="hidden"
                            />
                        </label>

                        <div className="flex gap-2">
                            <button
                                type="button"
                                onClick={handleCancelEdit}
                                className="cursor-pointer rounded-lg bg-slate-200 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-300"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                disabled={
                                    isUpdatingPost ||
                                    (!editBody.trim() && !editImage && !editImgPreview)
                                }
                                className="cursor-pointer rounded-lg bg-[#00298d] px-4 py-1.5 text-xs font-bold text-white hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                {isUpdatingPost ? "Saving..." : "Save"}
                            </button>
                        </div>
                    </div>
                </form>
            ) : (
                <>
                    {postCard.body && (
                        <p className="wrap-break-word px-4 pb-3 text-sm text-slate-800">
                            {postCard.body}
                        </p>
                    )}

                    {postCard.image && (
                        <img
                            src={postCard.image}
                            alt="Post media content"
                            className="max-h-120 w-full object-cover"
                        />
                    )}
                </>
            )}

            <div className="flex items-center justify-between px-4 py-3 text-sm text-slate-500">
                <div className="flex items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-500 text-white">
                        <PiThumbsUpFill size={14} />
                    </span>
                    <span>likes {postCard.likesCount} </span>
                </div>
                <div className="flex items-center gap-3 text-xs">
                    <span className="flex items-center gap-1">
                        <IoRepeat size={16} />
                        {postCard.sharesCount} shares
                    </span>
                    <span>{postCard.commentsCount} comments</span>

                    <Link
                        to={`/postdetails/${postCard._id}`}
                        className="cursor-pointer font-bold text-[#00298d] hover:underline"
                    >
                        View details
                    </Link>
                </div>
            </div>

            <div className="mx-4 grid grid-cols-3 border-t border-slate-200 py-1 text-sm font-semibold text-slate-600">
                <button
                    onClick={likePostFun}
                    type="button"
                    className="flex cursor-pointer items-center justify-center gap-2 rounded-lg py-2.5 transition hover:bg-slate-50"
                >
                    {!isLiked ? (
                        <PiThumbsUp size={20} />
                    ) : (
                        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-500 text-white">
                            <PiThumbsUpFill size={14} />
                        </span>
                    )}
                    <span>likes {postCard.likesCount}</span>
                </button>
                <button
                    onClick={toogleComments}
                    type="button"
                    className="flex cursor-pointer items-center justify-center gap-2 rounded-lg py-2.5 transition hover:bg-slate-50"
                >
                    <IoChatbubbleOutline size={20} />
                    <span>comments {postCard.commentsCount} </span>
                </button>
                <button
                    type="button"
                    className="flex cursor-pointer items-center justify-center gap-2 rounded-lg py-2.5 transition hover:bg-slate-50"
                >
                    <IoShareSocialOutline size={20} />
                    Share
                </button>
            </div>

            {!showComments && sortedComments.length > 0 && (
                <div className="m-4 rounded-2xl border border-slate-200 bg-slate-50 p-3">
                    <p className="text-xs font-bold uppercase text-slate-500">
                        Top Comment
                    </p>
                    <CommentItem comment={sortedComments[0]} isTop />
                    <button
                        type="button"
                        onClick={toogleComments}
                        className="cursor-pointer text-xs font-bold text-blue-600 hover:underline"
                    >
                        View all comments
                    </button>
                </div>
            )}

            {showComments && (
                <div className="border-t border-slate-200 bg-slate-50 p-4">
                    <div className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3">
                        <h3 className="text-sm font-bold text-slate-900">Comments</h3>
                        <span className="rounded-full bg-blue-50 px-2 py-0.5 text-xs font-bold text-blue-600">
                            {commentArr.length}
                        </span>
                    </div>

                    {sortedComments.map((comment) => (
                        <CommentItem key={comment._id} comment={comment} />
                    ))}

                    <CreateComment id={postCard._id} />
                </div>
            )}
        </div>
    );
}