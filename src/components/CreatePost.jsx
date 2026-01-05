import { useRef, useContext } from "react";
import { PostList } from "../store/post-list-store";

const CreatePost = () => {

    const { addPost } = useContext(PostList);

    let userIdElement = useRef();
    let postTitleElement = useRef();
    let postBodyElement = useRef();
    let reactionsElement = useRef();
    let tagsElement = useRef();

    const handleSubmit = (event) => {
        event.preventDefault();
        const userId = userIdElement.current.value;
        const postTitle = postTitleElement.current.value;
        const postBody = postBodyElement.current.value;
        const reactions = reactionsElement.current.value;
        const tags = tagsElement.current.value.split(" ").filter((tag) => tag.trim() !== "");
        
        userIdElement.current.value = "";
        postTitleElement.current.value = "";
        postBodyElement.current.value = "";
        reactionsElement.current.value = "";
        tagsElement.current.value = "";

        fetch("https://dummyjson.com/posts/add", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                title: postTitle,
                body: postBody,
                reactions: reactions,
                userId: userId,
                tags: tags
            })
        }).then((res) => res.json()).then((post) => addPost(post));
    };

    return (
        <form className="create-post" onSubmit={handleSubmit}>
            <div className="mb-3">
                <label htmlFor="userId" className="form-label">
                    User ID
                </label>
                <input 
                    type="text"
                    ref={userIdElement}
                    className="form-control" 
                    id="userId"
                    placeholder="Enter your user id here"
                />
            </div>

            <div className="mb-3">
                <label htmlFor="title" className="form-label">
                    Post Title
                </label>
                <input 
                    type="text" 
                    ref={postTitleElement}
                    className="form-control" 
                    id="title"
                    placeholder="How are you feeling today..."
                />
            </div>

            <div className="mb-3">
                <label htmlFor="body" className="form-label">
                    Post Content
                </label>
                <textarea
                    ref={postBodyElement}
                    rows="4"
                    className="form-control"
                    id="body"
                    placeholder="Tell us more about it..."
                />
            </div>

            <div className="mb-3">
                <label htmlFor="reactions" className="form-label">
                    Number of reactions
                </label>
                <input 
                    type="text"
                    ref={reactionsElement}
                    rows="4"
                    className="form-control" 
                    id="reactions"
                    placeholder="How many people reacted to this post"
                />
            </div>

            <div className="mb-3">
                <label htmlFor="tags" className="form-label">
                    Hashtags
                </label>
                <input 
                    type="text"
                    rows="4"
                    className="form-control" 
                    id="tags"
                    ref={tagsElement}
                    placeholder="Enter your hashtags here"
                />
            </div>
            

            <button type="submit" className="btn btn-primary">
                Post
            </button>
        </form>
    );
}

export default CreatePost;