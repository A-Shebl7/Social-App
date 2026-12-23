import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { IoClose, IoImageOutline } from "react-icons/io5";
import { toast } from "react-toastify";
import type { CommentInterface } from "../interfaces/comment-item.api";
import { timeAgo } from "../../../Utilities/time-ago";
import { DecodeFun } from "../../../Utilities/decode-fun";
import { updateComment } from "../apis/update-comment.api";
import CommentDropDown from "./CommentDropDown";

export default function CommentItem({ comment, isTop = false }: { comment: CommentInterface, isTop?: boolean }) {
    const queryClient = useQueryClient();

    const [isEditing, setIsEditing] = useState(false);
    const [editBody, setEditBody] = useState(comment.content || "");
    const [editImage, setEditImage] = useState<File | null>(null);
    const [editImgPreview, setEditImgPreview] = useState<string>(comment.image || "");

    const isOwner = comment?.commentCreator?._id === DecodeFun();

    const { mutate: mutateUpdate, isPending: isUpdating } = useMutation({
        mutationFn: updateComment,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["feed"] });
            queryClient.invalidateQueries({ queryKey: ["myposts"] });
            queryClient.invalidateQueries({ queryKey: ["comments", comment.post] });
            queryClient.invalidateQueries({ queryKey: ["postDetils", comment.post] });
            toast.success("Comment updated successfully");
            setIsEditing(false);
            setEditImage(null);
        },
        onError: (err: any) => {
            toast.error(err?.response?.data?.message || "Failed to update comment");
        },
    });

    function handleEditImageChange(e: React.ChangeEvent<HTMLInputElement>) {
        const file = e.target.files?.[0];
        if (!file) return;
        if (editImgPreview.startsWith("blob:")) URL.revokeObjectURL(editImgPreview);
        setEditImage(file);
        setEditImgPreview(URL.createObjectURL(file));
        e.target.value = "";
    }

    function handleRemoveEditImage() {
        if (editImgPreview.startsWith("blob:")) URL.revokeObjectURL(editImgPreview);
        setEditImage(null);
        setEditImgPreview(comment.image || "");
    }

    function handleCancelEdit() {
        if (editImgPreview.startsWith("blob:")) URL.revokeObjectURL(editImgPreview);
        setIsEditing(false);
        setEditBody(comment.content || "");
        setEditImage(null);
        setEditImgPreview(comment.image || "");
    }

    function handleSaveEdit(e: React.FormEvent) {
        e.preventDefault();
        if (!editBody.trim() && !editImage && !editImgPreview) return;

        const formData = new FormData();
        if (editBody.trim()) formData.append("content", editBody.trim());
        if (editImage) formData.append("image", editImage);

        mutateUpdate({ postId: comment.post, commentId: comment._id, formData });
    }

    return (
        <div className="my-3 flex items-start gap-3">
            <img
                className="h-10 w-10 shrink-0 rounded-full object-cover"
                src={comment?.commentCreator?.photo}
                alt={comment?.commentCreator?.name}
            />
            <div className={`min-w-0 ${isTop || isEditing ? "flex-1" : ""}`}>
                {isEditing ? (
                    <form onSubmit={handleSaveEdit} className="rounded-2xl bg-slate-100 p-3">
                        <textarea
                            value={editBody}
                            onChange={(e) => setEditBody(e.target.value)}
                            rows={2}
                            spellCheck="false"
                            className="w-full resize-none border-0 bg-transparent p-0 text-sm text-slate-900 outline-none focus:ring-0"
                        />

                        {editImgPreview && (
                            <div className="relative mt-2">
                                <img
                                    className="max-h-60 w-full rounded-xl object-cover"
                                    src={editImgPreview}
                                    alt="Edit comment preview"
                                />
                                {editImage && (
                                    <button
                                        type="button"
                                        onClick={handleRemoveEditImage}
                                        className="absolute right-3 top-3 cursor-pointer rounded-full bg-black/60 p-1 text-white"
                                    >
                                        <IoClose size={20} />
                                    </button>
                                )}
                            </div>
                        )}

                        <div className="mt-2 flex items-center justify-between">
                            <label className="cursor-pointer rounded-full p-2 text-slate-600 hover:bg-slate-200">
                                <IoImageOutline size={20} />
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
                                    disabled={isUpdating || (!editBody.trim() && !editImage && !editImgPreview)}
                                    className="cursor-pointer rounded-lg bg-[#00298d] px-4 py-1.5 text-xs font-bold text-white hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    {isUpdating ? "Saving..." : "Save"}
                                </button>
                            </div>
                        </div>
                    </form>
                ) : (
                    <div className="flex items-start gap-1">
                        <div className={`rounded-2xl px-4 py-2 ${isTop ? "flex-1 bg-white" : "w-fit max-w-full bg-slate-100"}`}>
                            <p className="text-sm font-bold text-slate-900">
                                {comment?.commentCreator?.name}
                            </p>
                            {!isTop && (
                                <p className="text-xs text-slate-500">
                                    @{comment?.commentCreator?.username} · {timeAgo(comment.createdAt)}
                                </p>
                            )}
                            {comment?.content && (
                                <p className="wrap-break-word text-sm text-slate-800">
                                    {comment.content}
                                </p>
                            )}
                            {comment?.image && (
                                <img
                                    src={comment.image}
                                    alt="Post media content"
                                    className="mt-2 max-h-60 w-full rounded-xl object-cover"
                                />
                            )}
                        </div>
                        {!isTop && isOwner && (
                            <CommentDropDown
                                postId={comment.post}
                                commentId={comment._id}
                                onEdit={() => setIsEditing(true)}
                            />
                        )}
                    </div>
                )}
                {!isTop && !isEditing && (
                    <div className="mt-1 flex items-center gap-3 px-2 text-xs font-semibold text-slate-500">
                        <span>{timeAgo(comment.createdAt)}</span>
                        <button type="button" className="cursor-pointer hover:underline">
                            Like ({comment.likes.length})
                        </button>
                        <button type="button" className="cursor-pointer hover:underline">
                            Reply
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
