import type { Post } from "../../../types/Post.ts";
import { TweetImageGrid } from "../../layout/media/TweetImageGrid.tsx";
import { Poll } from "../Poll.tsx";
import { PostLine } from "../tweetInfo/PostLine.tsx";

type TweetImagesRowProps = {
  post: Post;
  isParentPost?: boolean;
  isMainPost?: boolean;
};

export function TweetImagesRow({
  post,
  isParentPost,
  isMainPost,
}: TweetImagesRowProps) {
  return (
    <>
      {isParentPost && <PostLine showLine={isParentPost} />}
      <div className={`${isMainPost ? "col-span-2" : "col-start-2"} `}>
        {post.post_media && post.post_media.length > 0 ? (
          <TweetImageGrid media={post.post_media} />
        ) : (
          post.poll_id && <Poll pollId={post.poll_id} post={post} />
        )}
      </div>
    </>
  );
}
