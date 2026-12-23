import { Dropdown, DropdownItem, Spinner } from "flowbite-react";
import { IoCreateOutline, IoEllipsisHorizontal, IoTrashOutline } from "react-icons/io5";
import { dropdownItemClass } from "../../../Utilities/dropdown-classes";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deletePost } from "../../posts/apis/delete-post.api";
import { toast } from "react-toastify";

export default function DropDownCom({
    id,
    onEdit,
}: {
    id: string;
    onEdit?: () => void;
}) {
    const q = useQueryClient();

    const { mutate: deleteMutate, isPending: isDeleting } = useMutation({
        mutationFn: deletePost,
        onSuccess: () => {
            q.invalidateQueries({ queryKey: ["feed"] });

            q.invalidateQueries({ queryKey: ["myposts"] });
            q.invalidateQueries({ queryKey: ["postDetils", id] });
            toast.success("Post deleted successfully");
        },
        onError: (err: any) => {
            toast.error(err?.response?.data?.message || "Failed to delete post");
        },
    });

    function deletePostFun() {
        deleteMutate(id);
    }

    if (isDeleting)
        return (
            <div className="flex justify-center py-20">
                <Spinner size="xl" />
            </div>
        );

    return (
        <Dropdown
            arrowIcon={false}
            inline
            className="rounded-2xl bg-white! p-2 shadow-lg"
            label={
                <span
                    aria-label="More options"
                    className="flex cursor-pointer rounded-full p-1.5 text-black hover:bg-slate-100"
                >
                    <IoEllipsisHorizontal size={20} />
                </span>
            }
        >
            <DropdownItem
                icon={IoCreateOutline}
                onClick={() => onEdit?.()}
                className={dropdownItemClass}
            >
                Update
            </DropdownItem>
            <DropdownItem
                icon={IoTrashOutline}
                onClick={deletePostFun}
                className={dropdownItemClass}
            >
                Delete
            </DropdownItem>
        </Dropdown>
    );
}