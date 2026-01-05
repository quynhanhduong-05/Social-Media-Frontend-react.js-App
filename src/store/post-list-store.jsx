import { createContext, useReducer, useCallback, useState } from "react";

export const PostList = createContext({
    postList: [],
    fetching: false,
    addPost: () => {},
    addInitialPosts: () => {},
    deletePost: () => {}
});

const postListReducer = (currPostList, action) => {
    let newPostList = currPostList;
    if (action.type === 'DELETE_POST') {
        newPostList = currPostList.filter(
            (post) => post.id !== action.payload.postId
        );
    } else if (action.type === 'ADD_INITIAL_POSTS') {
        newPostList = action.payload.posts;
    } else if (action.type === 'ADD_POST') {
        newPostList = [action.payload, ...currPostList]
    }
    return newPostList;
};

const DEFAULT_POST_LIST = [
    {
        id: '1',
        title: 'Go to Mumbai',
        body: 'Hi Friends, I am going to Mumbai for my vacation. Hope to enjoy a lot. Peace out.',
        reactions: 0,
        userId: 'user-9',
        tags: ['vacation', 'Mumbai', 'Enjoying']
    },
    {
        id: '2',
        title: 'Bali village',
        body: 'Going to Bali right now! So excited!',
        reactions: 15,
        userId: 'user-12',
        tags: ['vacation', 'Bali', 'Enjoying']
    },
];

const PostListProvider = ({children}) => {
    const [postList, dispatchPostList] = useReducer(postListReducer, []);
    const [fetching, setFetching] = useState(false);

    const addInitialPosts = (posts) => {
        dispatchPostList({
            type: 'ADD_INITIAL_POSTS',
            payload: {
                posts,
            }
        });
    };

    const addPost = (post) => {
        dispatchPostList({
            type: 'ADD_POST',
            payload: post
        });
    };

    const deletePost = useCallback((postId) => {
        dispatchPostList({
            type: 'DELETE_POST',
            payload: {
                postId,
            },
        });
    }, [dispatchPostList]);

    const arr = [5,2,6,7,4];
    const sortedArr = arr.sort();

    return (
        <PostList.Provider value={{
            postList,
            fetching,
            addPost,
            addInitialPosts,
            deletePost
        }}>
            {children}
        </PostList.Provider>
    );
};

export default PostListProvider;