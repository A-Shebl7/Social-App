import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Spinner } from "flowbite-react";
import { toast } from "react-toastify";
import { getFeed } from "./apis/feed.api";
import FeedItem from "./Components/FeedItem";
import SideBar from "./Components/SideBar";
import CreatePost from "../posts/CreatePost";

export default function Feed() {
  // const [productList, setProductList] = useState<null | Post[]>(null)
  // const [isLoading, setLoading] = useState<boolean>(false)
  // const [err, setErr] = useState<null | string>(null)
  // async function getFeedFun() {
  //   setLoading(true)
  //   try {
  //     const payload = await getFeed()
  //     setProductList(payload?.data?.posts);
  //     setErr(null)
  //   } catch (error: any) {
  //     setErr(error.response?.data?.message ?? "Something went wrong");
  //   }
  //   finally {
  //     setLoading(false)
  //   }
  // }
  const token = localStorage.getItem(`userToken`)
  const { data, isLoading, isError, error } = useQuery({
    queryKey: [`feed`],
    queryFn: getFeed,
    refetchOnWindowFocus: false,
    refetchOnMount: false,
    enabled: !!token
  });


  // console.log("isLoading", isLoading);
  // console.log("isFetching", isFetching);

  // useEffect(() => { getFeedFun() }, [])


  useEffect(() => {
    if (isError) toast.error(error.message)
  }, [isError, error])

  return (
    <div className="grid grid-cols-12 gap-6 py-6">
      <div className="col-span-12 hidden lg:col-span-3 lg:block">
        <SideBar />
      </div>

      <div className="col-span-12 lg:col-span-6">
        <CreatePost />
        {isLoading && (
          <div className="flex justify-center py-20">
            <Spinner size="xl" />
          </div>
        )}
        {data?.data?.posts?.map(post => <FeedItem key={post._id} postCard={post}></FeedItem>)}
      </div>
    </div>
  );
}
