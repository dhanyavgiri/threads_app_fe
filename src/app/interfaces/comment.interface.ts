import { User } from "./user.interface";

export interface Comment {
    text: string,
    parent: Comment,
    user: User
}