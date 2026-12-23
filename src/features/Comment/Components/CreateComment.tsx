import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useContext, useRef, useState, type ChangeEvent } from 'react'
import { IoClose, IoImageOutline, IoPaperPlaneOutline } from "react-icons/io5";
import { addComment } from '../apis/add-comment.api';
import { authContext } from '../../../context/AuthContext';
import { toast } from 'react-toastify';


export default function CreateComment({ id }: { id: string }) {
    const context = useContext(authContext)
    if (!context)
        throw new Error(`CreateComment must be provided in context`)
    const { user } = context

    const content = useRef<HTMLTextAreaElement | null>(null)
    const [hasText, setHasText] = useState<boolean>(false)
    const [image, setImage] = useState<File | null>(null)
    const [imgPreview, setImgPreview] = useState<string>(``)
    const query = useQueryClient()

    const { mutate, isPending } = useMutation({
        mutationFn: addComment, onSuccess: () => {
            Cancel()
            query.invalidateQueries({ queryKey: [`feed`] })
            query.invalidateQueries({ queryKey: [`comments`, id] })
            query.invalidateQueries({ queryKey: [`postDetils`, id] })
            query.invalidateQueries({ queryKey: [`myposts`] })
        },
        onError: (err: any) => {
            toast.error(err?.response?.data?.message || `Something went wrong`)
        }
    })
    function getText(e: ChangeEvent<HTMLTextAreaElement>) {
        setHasText(e.target.value.trim() !== ``)
    }

    function getImage(e: ChangeEvent<HTMLInputElement>) {
        const file = e.target.files?.[0]
        if (!file) return;
        setImage(file)
        setImgPreview(URL.createObjectURL(file))
        e.target.value = ``
    }

    function getData(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault()
        const formData = new FormData()
        formData.append(`content`, content.current?.value!)
        if (image)
            formData.append(`image`, image)
        mutate({ id, formData })
    }

    function closeImg() {
        if (imgPreview) URL.revokeObjectURL(imgPreview)
        setImage(null)
        setImgPreview(``)
    }

    function Cancel() {
        closeImg()
        setHasText(false)
        if (content.current)
            content.current!.value = ``
    }

    return (
        <form onSubmit={getData} className="mt-3 flex items-start gap-3">
            <img
                className="h-10 w-10 shrink-0 rounded-full object-cover"
                src={user?.photo}
                alt={user?.username}
            />
            <div className="min-w-0 flex-1 rounded-2xl bg-slate-100 p-3">
                <textarea
                    ref={content}
                    onChange={getText}
                    rows={2}
                    spellCheck="false"
                    placeholder={`Comment as ${user?.username}...`}
                    className="w-full resize-none border-0 bg-transparent p-0 text-sm text-slate-900 placeholder-slate-500 outline-none focus:ring-0"
                />

                {imgPreview && (
                    <div className="relative mt-2">
                        <img className="max-h-60 w-full rounded-xl object-cover" src={imgPreview} alt="Comment preview" />
                        <button
                            type="button"
                            onClick={closeImg}
                            className="absolute right-3 top-3 cursor-pointer rounded-full bg-black/60 p-1 text-white"
                        >
                            <IoClose size={20} />
                        </button>
                    </div>
                )}

                <div className="mt-2 flex items-center justify-between">
                    <div className="flex items-center gap-1 text-slate-600">
                        <input type="file" accept="image/*" className="hidden" id={`file-${id}`} onChange={getImage} />
                        <label
                            htmlFor={`file-${id}`}
                            className="cursor-pointer rounded-full p-2 hover:bg-slate-200"
                        >
                            <IoImageOutline size={20} />
                        </label>
                    </div>
                    <button
                        type="submit"
                        disabled={isPending || (!hasText && !image)}
                        className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-blue-500 text-white transition hover:bg-blue-600 disabled:cursor-not-allowed disabled:bg-blue-300"
                    >
                        <IoPaperPlaneOutline size={20} />
                    </button>
                </div>
            </div>
        </form>
    )
}