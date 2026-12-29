export type PostComment = {
  _id: string;
  content?: string | null;
  image?: string | null;
  createdAt: string | Date;
  commentCreator: {
    _id?: string;
    name: string;
    photo?: string | null;
  } | null;
};

export type CommentsResponse = {
  success: boolean;
  message?: string;
  data: { comments: PostComment[] };
  meta?: {
    pagination?: {
      numberOfPages?: number;
      nextPage?: number | null;
      total?: number;
    };
  };
};
