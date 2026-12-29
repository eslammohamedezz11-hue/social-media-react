export interface PostsResponseI {
  success: boolean;
  message: string;
  data: {
    posts: Post[];
  };
  meta: {
    pagination: PaginationI;
  };
}

export interface Post extends PostI {
  bookmarked: boolean;
}

export interface PostI {
  _id: string;
  id: string;
  body?: string;
  image?: string;
  privacy: string;
  user: UserI;
  sharedPost: PostI | null;
  likes: string[];
  createdAt: string;
  commentsCount: number;
  topComment: TopCommentI | null;
  sharesCount: number;
  likesCount: number;
  isShare: boolean;
}

export interface UserI {
  _id: string;
  name: string;
  username: string;
  photo: string;
}

export interface TopCommentI {
  _id: string;
  content: string;
  commentCreator: UserI;
  post: string;
  parentComment: string | null;
  likes: string[];
  createdAt: string;
}

export interface PaginationI {
  currentPage: number;
  numberOfPages: number;
  limit: number;
  nextPage: number;
  total: number;
}