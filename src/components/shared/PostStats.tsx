
import { useDeleteSavedPost, useGetCurrentUser, useLikePost, useSavePost } from "@/lib/react-query/queriesAndMutations";
import { checkIsLiked } from "@/lib/utils";
import { Models } from "appwrite"
import React, { useEffect, useState } from "react";
import Loader from "../ui/Loader";

type PostStatsProps = {
    post?: Models.Document;
    userId: string;
}

const PostStats = ({ post, userId }: PostStatsProps) => {
    // FIX 1: Default to empty array [] so it is never undefined
    const likesList = post?.likes?.map((user: Models.Document) => user.$id) || [];
    
    // FIX 2: Initialize state with the safe list
    const [likes, setLikes] = useState<string[]>(likesList);
    const [isSaved, setIsSaved] = useState(false);

    const { mutate: likePost } = useLikePost();
    const { mutate: savePost, isPending: isSavingPost } = useSavePost();
    const { mutate: deleteSavedpost, isPending: isDeletingSaved } = useDeleteSavedPost();
    
    const { data: currentUser } = useGetCurrentUser();

    // FIX 3: Optional chaining for currentUser?.save
    const savedPostRecord = currentUser?.save?.find((record: Models.Document) => record.post.$id === post?.$id);

    useEffect(() => {
        // FIX 4: Update state safely when props change
        const safeLikes = post?.likes?.map((user: Models.Document) => user.$id) || [];
        setLikes(safeLikes);
        setIsSaved(!!savedPostRecord);
    }, [post, currentUser]);

    const handleLikePost = (e: React.MouseEvent) => {
        e.stopPropagation();

        let newLikes = [...likes];
        const hasLiked = newLikes.includes(userId);

        if (hasLiked) {
            newLikes = newLikes.filter((id) => id !== userId);
        } else {
            newLikes.push(userId);
        }

        setLikes(newLikes);
        likePost({ postId: post?.$id || '', likesArray: newLikes });
    };

    const handleSavePost = (e: React.MouseEvent) => {
        e.stopPropagation();

        if (savedPostRecord) {
            setIsSaved(false);
            deleteSavedpost(savedPostRecord.$id);
        } else {
            savePost({ postId: post?.$id || '', userId });
            setIsSaved(true);
        }
    };

    return (
        <div className="flex justify-between items-center z-20">
            <div className="flex gap-2 mr-5">
                <img
                    src={`${checkIsLiked(likes, userId) ? "/assets/icons/liked.svg" : "/assets/icons/like.svg"}`}
                    alt="like"
                    width={20}
                    height={20}
                    onClick={handleLikePost}
                    className="cursor-pointer"
                />
                {/* FIX 5: Fallback to 0 if length read fails */}
                <p className="small-medium lg:base-medium">{likes?.length || 0}</p>
            </div>

            <div className="flex gap-2">
                {isSavingPost || isDeletingSaved ? <Loader /> : <img
                    src={`${isSaved ? "/assets/icons/saved.svg" : "/assets/icons/save.svg"}`}
                    alt="save"
                    width={20}
                    height={20}
                    onClick={handleSavePost}
                    className="cursor-pointer"
                />}
            </div>
        </div>
    );
};

export default PostStats;