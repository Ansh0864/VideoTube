// src/routes/video.routes.js (in your backend project)
import { Router } from 'express';
import {
    deleteVideo,
    getAllVideos,
    getVideoById,
    publishAVideo,
    togglePublishStatus,
    updateVideo,
} from "../controllers/video.controller.js"
import {verifyJWT} from "../middlewares/auth.middleware.js"
import {upload} from "../middlewares/multer.middleware.js"

const router = Router();
// router.use(verifyJWT); // Removed this line

router
    .route("/")
    .get(getAllVideos) // Publicly accessible
    .post(
        verifyJWT, // PROTECTED: Only logged-in users can publish
        upload.fields([
            {
                name: "videoFile",
                maxCount: 1,
            },
            {
                name: "thumbnail",
                maxCount: 1,
            },
            
        ]),
        publishAVideo
    );

router
    .route("/:videoId")
    .get(getVideoById) // Publicly accessible
    .delete(verifyJWT, deleteVideo) // PROTECTED
    .patch(verifyJWT, upload.single("thumbnail"), updateVideo); // PROTECTED

router.route("/toggle/publish/:videoId").patch(verifyJWT, togglePublishStatus); // PROTECTED

export default router