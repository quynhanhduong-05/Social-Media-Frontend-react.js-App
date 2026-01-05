import Post from "./Post";
import { PostList as PostListData } from "../store/post-list-store";
import { useContext, useEffect, useState } from "react";
import WelcomeMessage from "./WelcomeMessage";
import LoadingSpinner from "./LoadingSpinner";

const PostList = () => {
    const { postList, fetching, addInitialPosts } = useContext(PostListData);
    /*const [fetching, setFetching] = useState(false);
    useEffect(() => {
        setFetching(true);
        const controller = new AbortController();
        const signal = controller.signal;
        
        fetch("https://dummyjson.com/posts", { signal }).then((res) => res.json()).then((data) => {
            addInitialPosts(data.posts);
            setFetching(false);
        })
        .catch(err => console.error(err));
        return () => {
            console.log("Cleaning up UseEffect");
        };
    }, []);*/

    return <>
    {fetching && <LoadingSpinner />}
    {!fetching && postList.length === 0 && (<WelcomeMessage/>)}
    {!fetching && postList.map((post) => <Post key={post.id} post={post}/>)}
    </>
};

export default PostList;