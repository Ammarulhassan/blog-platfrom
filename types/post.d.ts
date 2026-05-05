import { IUser } from "./user";

export interface IPost {
  _id: string;
  title: string;
  slug: string;
  content: string;
  excerpt?: string;
  coverImage?: string;
  author: IUser;
  tags: string[];
  likes: string[];
  published: boolean;
  createdAt: string;
  updatedAt: string;
}
