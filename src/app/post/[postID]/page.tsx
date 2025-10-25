import { ButtonIconDelete } from "@/components/ButtonIconDelete"
import { ButtonEditPost } from "@/components/ButtonEditPost"
import { ButtonShare } from "@/components/ButtonShare"
import { Emoji } from "@/components/Emoji"
import { PostImages } from "@/components/PostImages"
import { Stars } from "@/components/Stars"
import { TripDate } from "@/components/TripDate"
import { UserBadge } from "@/components/UserBadge"
import { isContentMine } from "@/helpers/isContentMine"
import { IPost } from "@/interfaces/interfaces"
import { connectDB } from "@/lib/mongo"
import { Post } from "@/models/Post"
import { auth } from "@clerk/nextjs/server"
import { Box, Divider, Typography } from "@mui/material"
import { notFound } from "next/navigation"
import { EllipsisText } from "@/components/EllipsisText"
import { ButtonMarkAsVisited } from "@/components/ButtonMarkAsVisited"
import { NotFound } from "@/components/NotFound"
import { Metadata } from "next"

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { postID } = await params
    try {
        const decodedPostID = decodeURIComponent(postID)
        const post = await Post.findById(decodedPostID).lean<IPost>()
  
      return {
        title: `${post?.placeTitle}`,
      }
    } catch {
      return {
        title: "Post not found",
      }
    }
}

type Props = {
    params: Promise<{ postID: string }>
}

export default async function PostPage({ params } : Props) {
    const { userId } = await auth()
    const { postID } = await params
    const decodedPostID = decodeURIComponent(postID)
    await connectDB()
    const post = await Post.findById(decodedPostID).lean<IPost>()
    if(!post) return notFound()

    if(post.isReported) {
        return (
            <Box bgcolor="white" minHeight="100vh" display="flex" alignItems="center" justifyContent="center">
                <NotFound 
                    message="This post is being reviewed by our team"
                    btnTitle="Home"
                    href="/"
                    showBtn
                />
            </Box>
        )
    }
    
    if( (post.userID !== userId) && (!post.isPublic) ) {
        return (
            <Box bgcolor="white" minHeight="100vh" display="flex" alignItems="center" justifyContent="center">
                <Typography>This post is private.</Typography>
                <NotFound
                    message="This post is private"
                    btnTitle="Feed"
                    href="/feed"
                    showBtn
                />
            </Box>
        )
    }

  return (
    <Box bgcolor="white" minHeight="100vh">

        <Box py={14} px={{ xs: 2, md: 10, lg: 16 }} color="black">

            <Box mb={2} display="flex" alignItems="center" justifyContent="end" gap={1}>
                <ButtonShare
                    successSnackbarMsg="Post URL copied"
                    url={`/post/${postID}`}
                />
                {userId && isContentMine(userId, post.userID) && 
                    <>
                        {!post.beenThere && 
                            <ButtonMarkAsVisited 
                                postCreatedBy={post.userID} 
                                postID={postID} 
                                fontSize="medium" 
                            />
                        }

                        <ButtonEditPost
                            postID={postID}
                        />
                        <ButtonIconDelete
                            deleteID={postID}
                            deleteOperation="delete_post"
                            modalTitle="Delete this post?"
                            tooltipBtn="Delete post"
                        />
                    </>
                }
            </Box>

            <Box width="100%" display="flex" alignItems={{ xs: "start", md: "center" }} justifyContent="space-between" flexDirection={{ xs: "column-reverse", md: "row" }} gap={{ xs: 2, md: 0 }}>
                <Box width="100%">
                    <EllipsisText 
                        textValue={post.placeTitle}
                        fontSize={16}
                        fontBold
                        maxWidth={{ xs: "100%" }}
                    />
                </Box>
                <UserBadge 
                    userID={post.userID} 
                    county={post.county}
                    lat={post.lat}
                    lon={post.lon}
                    municipality={post.municipality}
                    placeName={post.placeName}
                    showLocation
                    countryCode={post.country_code}
                />
            </Box>

            <Box mb={4}>
                <TripDate tripDate={post.tripDate} />
            </Box>

            <Divider />

            {post.images.length > 0 && <PostImages images={post.images} height="700px" />}

            <Divider sx={{ my: 2 }} />

            {post.note && (
                <>
                    <Typography>{post.note}</Typography>
                    <Divider sx={{ my: 2 }} />
                </>
            )}

            {/* {post.stars > 0 && (
                <Box>
                    <Stars stars={post.stars} createdByUserID={post.userID} />
                </Box>
            )} */}

            <Divider sx={{ mt: 2 }} />

            <Box display="flex" alignItems="center" justifyContent="space-between">
                <Emoji postID={postID} />
            </Box>
        </Box>
        
    </Box>
  );
}