
import { Models } from "appwrite";

export type INavLink = {
    imgURL: string;
    route: string;
    label: string;
};

export type IUpdateUser = {
    userId: string;
    name: string;
    bio: string;
    imageId: string;
    imageUrl: string;
    file: File[];
};

export type INewPost = {
    userId: string;
    caption: string;
    file: File[];
    location?: string;
    tags?: string;
};

export type IUpdatePost = {
    postId: string;
    caption: string;
    imageId: string;
    imageUrl: string;
    file: File[];
    location?: string;
    tags?: string;
};

export type IUser = {
    id: string;
    name: string;
    username: string;
    email: string;
    imageUrl: string;
    bio: string;
};

export type INewUser = {
    name: string;
    email: string;
    username: string;
    password: string;
};

// New Types to fix 'Property does not exist' errors

export type IPost = Models.Document & {
    creator: IUser;
    caption: string;
    tags: string[];
    imageUrl: string;
    imageId: string;
    location: string;
    likes: string[];
};

export type IUserAccount = Models.Document & {
    name: string;
    username: string;
    email: string;
    imageUrl: string;
    bio: string;
    posts: Models.Document[];
    liked: Models.Document[];
    save: Models.Document[];
    followers: string[];
    following: string[];
};