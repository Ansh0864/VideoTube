import mongoose, {isValidObjectId} from "mongoose"
import {Video} from "../models/video.model.js"
import {User} from "../models/user.model.js"
import {ApiError} from "../utils/ApiError.js"
import {ApiResponse} from "../utils/ApiResponse.js"
import {asyncHandler} from "../utils/asyncHandler.js"
import {uploadOnCloudinary} from "../utils/cloudinary.js"


const getAllVideos = asyncHandler(async (req, res) => {
    let { page = 1, limit = 10, query, sortBy, sortType, userId } = req.query

    page = parseInt(page);
    limit = parseInt(limit);
    
    // Define the aggregation pipeline
    const pipeline = [
        // 1. Match only published videos
        { $match: { isPublished: true } } 
    ];

    // 2. Filtering by search query (if provided)
    if (query) {
        pipeline.push({
            $match: {
                $or: [
                    { title: { $regex: query, $options: "i" } },
                    { description: { $regex: query, $options: "i" } },
                ]
            }
        });
    }

    // 3. Filtering by specific user (if provided)
    if (userId) {
        if (!isValidObjectId(userId)) {
            throw new ApiError(400, "Invalid user ID");
        }
        pipeline.push({
            $match: {
                owner: new mongoose.Types.ObjectId(userId)
            }
        });
    }
    
    // --- Aggregation Steps for Final Output ---
    
    // 4. Lookup the owner details (needed for video card display)
    pipeline.push({
        $lookup: {
            from: "users",
            localField: "owner",
            foreignField: "_id",
            as: "owner",
            pipeline: [
                {
                    $project: {
                        username: 1,
                        fullName: 1,
                        avatar: 1,
                    }
                }
            ]
        }
    },
    // De-structure the owner array into a single object
    {
        $unwind: "$owner"
    });

    // 5. Lookup the likes (to determine total likes)
    pipeline.push({
        $lookup: {
            from: "likes",
            localField: "_id",
            foreignField: "video",
            as: "likes"
        }
    });

    // 6. Add fields: total likes, whether current user liked it (optional for homepage but good practice)
    pipeline.push({
        $addFields: {
            likesCount: {
                $size: "$likes"
            },
            // isLiked: {
            //     $cond: {
            //         if: {$in: [req.user?._id, "$likes.likedBy"]},
            //         then: true,
            //         else: false
            //     }
            // }
        }
    });

    // 7. Projection: select required fields and exclude temporary fields
    pipeline.push({
        $project: {
            videoFile: 1,
            thumbnail: 1,
            title: 1,
            description: 1,
            duration: 1,
            views: 1,
            createdAt: 1,
            owner: 1, // Already projected to be username, fullName, avatar
            likesCount: 1,
            // isLiked: 1
        }
    });


    // 8. Sorting (if provided)
    const sort = {};
    if (sortBy && sortType) {
        sort[sortBy] = sortType === "asc" ? 1 : -1;
    } else {
        // Default sort by creation date
        sort.createdAt = -1;
    }

    // Setup options for the aggregation paginate plugin
    const options = {
        page: page,
        limit: limit,
        sort: sort
    };

    // Use the custom plugin method
    // Note: The Video model must have the mongooseAggregatePaginate plugin attached
    const videoAggregate = Video.aggregate(pipeline);
    const result = await Video.aggregatePaginate(videoAggregate, options);
    
    // The result object contains: { docs: [...videos], totalDocs, limit, totalPages, page, pagingCounter, hasPrevPage, hasNextPage, prevPage, nextPage }

    // Returning the entire result object, which contains the 'docs' array
    return res.status(200).json(
        new ApiResponse(
            200, 
            result, // Return the full result object for pagination data
            "Videos fetched successfully"
        )
    );
})

const publishAVideo = asyncHandler(async (req, res) => {
// ... (rest of the file remains unchanged)
    const { title, description} = req.body
    
    // 1. Validation
    if ([title, description].some((field) => field?.trim() === "")) {
        throw new ApiError(400, "Title and description are required")
    }

    // req.files comes from multer (src/routes/video.routes.js)
    const videoFileLocalPath = req.files?.videoFile?.[0]?.path;
    const thumbnailLocalPath = req.files?.thumbnail?.[0]?.path;

    if (!videoFileLocalPath) {
        throw new ApiError(400, "Video file is missing")
    }

    if (!thumbnailLocalPath) {
        throw new ApiError(400, "Thumbnail file is missing")
    }
    
    // 2. Upload to Cloudinary
    const videoFile = await uploadOnCloudinary(videoFileLocalPath)
    const thumbnail = await uploadOnCloudinary(thumbnailLocalPath)

    if (!videoFile) {
        throw new ApiError(500, "Video file upload failed")
    }

    if (!thumbnail) {
        throw new ApiError(500, "Thumbnail upload failed")
    }

    // Duration is essential and should be provided by cloudinary response
    if (!videoFile.duration) {
        throw new ApiError(500, "Video duration is missing from upload response")
    }

    // 3. Create database entry
    const video = await Video.create({
        videoFile: videoFile.url,
        thumbnail: thumbnail.url,
        title,
        description,
        duration: videoFile.duration,
        owner: req.user?._id, // Set owner from the req.user object provided by verifyJWT
        isPublished: true,
    })

    const createdVideo = await Video.findById(video._id);

    if (!createdVideo) {
        throw new ApiError(500, "Video failed to publish, please try again")
    }

    // 4. Return response
    return res.status(200).json(
        new ApiResponse(200, createdVideo, "Video published successfully")
    )
})

const getVideoById = asyncHandler(async (req, res) => {
    const { videoId } = req.params
    //TODO: get video by id
})

const updateVideo = asyncHandler(async (req, res) => {
    const { videoId } = req.params
    //TODO: update video details like title, description, thumbnail

})

const deleteVideo = asyncHandler(async (req, res) => {
    const { videoId } = req.params
    //TODO: delete video
})

const togglePublishStatus = asyncHandler(async (req, res) => {
    const { videoId } = req.params
})

export {
    getAllVideos,
    publishAVideo,
    getVideoById,
    updateVideo,
    deleteVideo,
    togglePublishStatus
}