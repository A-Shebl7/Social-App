import { useContext, useState } from "react";
import { Avatar, Button } from "flowbite-react";
import { IoClose, IoImageOutline } from "react-icons/io5";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { addPost } from "./apis/Create-post.api";
import { authContext } from "../../context/AuthContext";

export default function CreatePost() {
    const context = useContext(authContext)
    if (!context)
        throw new Error(`CreatePost must be provided in context`)
    const { user } = context

    const [body, setBody] = useState<string>(``)
    const [image, setImage] = useState<File | null>(null)
    const [imgPreview, setImagePreview] = useState(``)

    const query = useQueryClient()
    const { mutate, isPending } = useMutation({
        mutationFn: addPost,
        onSuccess: () => {
            query.invalidateQueries({ queryKey: [`feed`] })
            toast.success(`Post created successfully`)
            cancel()
        },
        onError: (err: any) => {
            toast.error(err?.response?.data?.message || `Something went wrong`)
        }
    })

    function getBody(e: React.ChangeEvent<HTMLTextAreaElement>) {
        setBody(e.target.value)
    }

    function getImage(e: React.ChangeEvent<HTMLInputElement>) {
        const imgFile = e.target.files?.[0]
        if (!imgFile) return
        setImage(imgFile)
        setImagePreview(URL.createObjectURL(imgFile))
        e.target.value = ``
    }

    function closeImg() {
        if (imgPreview) URL.revokeObjectURL(imgPreview)
        setImage(null)
        setImagePreview(``)
    }

    function cancel() {
        closeImg()
        setBody(``)
    }

    function addPostFun() {
        const formdata = new FormData()
        if (body.trim())
            formdata.append(`body`, body.trim())
        if (image)
            formdata.append(`image`, image)

        mutate(formdata)
    }

    return (
        <div className="mb-5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex gap-3">
                <Avatar alt="User" img={user?.photo} rounded />
                <textarea
                    onChange={getBody}
                    value={body}
                    rows={3}
                    spellCheck="false"
                    placeholder="What's on your mind?"
                    className="w-full resize-none rounded-xl border-0 bg-slate-50 p-3 text-sm text-slate-900 outline-none focus:ring-2 focus:ring-[#00298d]/30"
                />
            </div>

            {imgPreview && (
                <div className="relative mt-3">
                    <img className="max-h-96 w-full rounded-xl object-cover" src={imgPreview} alt="Post preview" />
                    <button
                        type="button"
                        onClick={closeImg}
                        className="absolute right-3 top-3 cursor-pointer rounded-full bg-black/60 p-1 text-white"
                    >
                        <IoClose size={20} />
                    </button>
                </div>
            )}

            <div className="mt-3 flex items-center justify-between border-t border-slate-200 pt-3">
                <input onChange={getImage} type="file" accept="image/*" className="hidden" id="pfile" />
                <label
                    htmlFor="pfile"
                    className="flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                >
                    <IoImageOutline size={20} />
                    Photo
                </label>

                <div className="flex gap-2">
                    <Button
                        className="bg-[#00298d]! cursor-pointer"
                        onClick={addPostFun}
                        disabled={isPending || (!body.trim() && !image)}
                    >
                        {isPending ? `Posting...` : `Post`}
                    </Button>
                </div>
            </div>
        </div>
    )
}