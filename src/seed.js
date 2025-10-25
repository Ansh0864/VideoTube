import dotenv from "dotenv";
import mongoose from "mongoose";
import { User } from "./models/user.model.js";
import { Video } from "./models/video.model.js";
import { DB_NAME } from "./constants.js"; 

dotenv.config({
    path: './.env'
});

const MONGODB_URI = `${process.env.MONGODB_URI}/${DB_NAME}`;

// --- Mock Data ---

const MOCK_USER_DATA = {
    username: "dev_bytes",
    email: "dev@example.com",
    fullName: "Dev Bytes",
    // Improved placeholder avatar URL
    avatar: "https://i.ibb.co/Xz9G381/channel-avatar-tech.jpg", 
    password: "mockpassword123", 
};


async function seedDatabase() {
    console.log("Starting database seeding...");

    try {
        // 1. Connect to DB
        await mongoose.connect(MONGODB_URI);
        console.log(`\n MongoDB connected to: ${mongoose.connection.host}`);

        // 2. Find or Create Mock User
        let mockUser = await User.findOne({ username: MOCK_USER_DATA.username });

        if (!mockUser) {
            console.log("Creating new mock user...");
            // NOTE: Password is not hashed here, only for seeding simplicity.
            mockUser = await User.create(MOCK_USER_DATA);
            console.log(`Mock user created with ID: ${mockUser._id}`);
        } else {
            console.log(`Mock user found: ${mockUser.username}`);
            // Update avatar in case the user was created previously with a different one
            if (mockUser.avatar !== MOCK_USER_DATA.avatar) {
                mockUser.avatar = MOCK_USER_DATA.avatar;
                await mockUser.save({ validateBeforeSave: false });
                console.log("Mock user avatar updated.");
            }
        }

        const mockUserId = mockUser._id;
        
        // 3. Create Mock Videos (25 total)
        const mockVideos = [
            {
                title: "Build a Full Stack App in 1 Hour | React, Node.js & MongoDB",
                description: "The definitive speedrun guide to building a production-ready MERN stack application from scratch.",
                videoFile: "https://res.cloudinary.com/durgz7uis/image/upload/v1711200000/mock/video1.mp4",
                thumbnail: "https://i.ibb.co/q50Q5v5/react-thumbnail.jpg", 
                duration: 3600, 
                views: 52000,
                isPublished: true,
                owner: mockUserId
            },
            {
                title: "State Management in React with Redux Toolkit Explained",
                description: "Stop writing boilerplate code! Learn how Redux Toolkit simplifies complex state management in any app.",
                videoFile: "https://res.cloudinary.com/durgz7uis/image/upload/v1711200000/mock/video2.mp4",
                thumbnail: "https://i.ibb.co/S6w8G23/redux-toolkit.jpg", 
                duration: 1200, 
                views: 18500,
                isPublished: true,
                owner: mockUserId
            },
            {
                title: "The Ultimate Guide to Next.js Routing and Data Fetching",
                description: "Explore the App Router, Server Components, and advanced caching in the latest Next.js version.",
                videoFile: "https://res.cloudinary.com/durgz7uis/image/upload/v1711200000/mock/video3.mp4",
                thumbnail: "https://i.ibb.co/5c9QW01/next-js.jpg", 
                duration: 1800, 
                views: 29800,
                isPublished: true,
                owner: mockUserId
            },
            {
                title: "Clean API Design with Express.js and TypeScript",
                description: "Architect professional, scalable REST APIs using Express.js. Focus on middleware, error handling, and security.",
                videoFile: "https://res.cloudinary.com/durgz7uis/image/upload/v1711200000/mock/video4.mp4",
                thumbnail: "https://i.ibb.co/308n056/express-api.jpg", 
                duration: 900, 
                views: 11500,
                isPublished: true,
                owner: mockUserId
            },
            {
                title: "Advanced MongoDB Aggregation Pipeline Tricks",
                description: "Unlock the power of the aggregation framework for complex reporting and data transformations.",
                videoFile: "https://res.cloudinary.com/durgz7uis/image/upload/v1711200000/mock/video5.mp4",
                thumbnail: "https://i.ibb.co/8b7J2H7/mongodb-agg.jpg", 
                duration: 720, 
                views: 9200,
                isPublished: true,
                owner: mockUserId
            },
            {
                title: "Mastering Flexbox and Grid in Tailwind CSS",
                description: "Learn how to build any layout in minutes using utility-first CSS and Tailwind's powerful classes.",
                videoFile: "https://res.cloudinary.com/durgz7uis/image/upload/v1711200000/mock/video6.mp4",
                thumbnail: "https://i.ibb.co/1J5gT77/tailwind-css.jpg", 
                duration: 600, 
                views: 45000,
                isPublished: true,
                owner: mockUserId
            },
            {
                title: "Top 10 JavaScript Array Methods You Must Know",
                description: "Boost your code efficiency with map, filter, reduce, and lesser-known array methods.",
                videoFile: "https://res.cloudinary.com/durgz7uis/image/upload/v1711200000/mock/video7.mp4",
                thumbnail: "https://i.ibb.co/k2pD9g4/javascript-tricks.jpg", 
                duration: 480, 
                views: 31200,
                isPublished: true,
                owner: mockUserId
            },
            {
                title: "Secure Authentication: JWT vs Session-Based Cookies",
                description: "A comprehensive comparison of modern web security methods for user authentication.",
                videoFile: "https://res.cloudinary.com/durgz7uis/image/upload/v1711200000/mock/video8.mp4",
                thumbnail: "https://i.ibb.co/hK2y67s/node-js-thumbnail.jpg", 
                duration: 1080, 
                views: 6500,
                isPublished: true,
                owner: mockUserId
            },
            {
                title: "Live Coding: Building a Real-Time Chat App with WebSockets",
                description: "Follow along as we implement a real-time messaging service using Socket.io and Express.",
                videoFile: "https://res.cloudinary.com/durgz7uis/image/upload/v1711200000/mock/video9.mp4",
                thumbnail: "https://i.ibb.co/7Xg4Q5w/full-stack-tutorial.jpg", 
                duration: 2700, 
                views: 12000,
                isPublished: true,
                owner: mockUserId
            },
            {
                title: "AWS Deployment Guide for Node.js Applications (2025)",
                description: "The simplest way to containerize and deploy your Express API to a secure AWS environment.",
                videoFile: "https://res.cloudinary.com/durgz7uis/image/upload/v1711200000/mock/video10.mp4",
                thumbnail: "https://i.ibb.co/80Y5F4n/deployment.jpg", 
                duration: 2100, 
                views: 4800,
                isPublished: true,
                owner: mockUserId
            },
            {
                title: "Essential VS Code Extensions for Frontend Developers",
                description: "Boost your coding speed and efficiency with the must-have extensions for React, Vue, and plain JavaScript development.",
                videoFile: "https://res.cloudinary.com/durgz7uis/image/upload/v1711200000/mock/video11.mp4",
                thumbnail: "https://i.ibb.co/6P1D8hY/vs-code.jpg", 
                duration: 500, 
                views: 28000,
                isPublished: true,
                owner: mockUserId
            },
            {
                title: "Deep Dive: Performance Optimization in React",
                description: "Learn to profile your React components, use memoization (useMemo/useCallback), and identify rendering bottlenecks for faster apps.",
                videoFile: "https://res.cloudinary.com/durgz7uis/image/upload/v1711200000/mock/video12.mp4",
                thumbnail: "https://i.ibb.co/TmgR93G/react-perf.jpg", 
                duration: 1600, 
                views: 9500,
                isPublished: true,
                owner: mockUserId
            },
            {
                title: "Understanding Asynchronous JavaScript: Promises and Async/Await",
                description: "Demystify async programming. Go beyond callbacks and master Promises, Async/Await, and the Event Loop.",
                videoFile: "https://res.cloudinary.com/durgz7uis/image/upload/v1711200000/mock/video13.mp4",
                thumbnail: "https://i.ibb.co/Z1f2W9L/js-async.jpg", 
                duration: 1100, 
                views: 41000,
                isPublished: true,
                owner: mockUserId
            },
            {
                title: "Building Scalable Microservices with NestJS",
                description: "A comprehensive backend framework tutorial. Build a robust, enterprise-grade application architecture using NestJS and TypeScript.",
                videoFile: "https://res.cloudinary.com/durgz7uis/image/upload/v1711200000/mock/video14.mp4",
                thumbnail: "https://i.ibb.co/3s8R4tQ/nest-js.jpg", 
                duration: 2500, 
                views: 14500,
                isPublished: true,
                owner: mockUserId
            },
            {
                title: "Complete Guide to Git and GitHub Collaboration",
                description: "Master branching strategies, rebasing, pull requests, and resolving conflicts for efficient teamwork.",
                videoFile: "https://res.cloudinary.com/durgz7uis/image/upload/v1711200000/mock/video15.mp4",
                thumbnail: "https://i.ibb.co/0Xg7T8k/git-github.jpg", 
                duration: 800, 
                views: 105000,
                isPublished: true,
                owner: mockUserId
            },
            {
                title: "CSS Animations: Create Stunning Loaders and Effects",
                description: "Learn how to use keyframes, transitions, and transforms to build smooth, hardware-accelerated CSS animations.",
                videoFile: "https://res.cloudinary.com/durgz7uis/image/upload/v1711200000/mock/video16.mp4",
                thumbnail: "https://i.ibb.co/h9r7X8t/css-animations.jpg",
                duration: 420, 
                views: 19000,
                isPublished: true,
                owner: mockUserId
            },
            {
                title: "API Testing with Postman: The Complete Guide",
                description: "Master API development workflow, environment variables, and automated testing using Postman collections.",
                videoFile: "https://res.cloudinary.com/durgz7uis/image/upload/v1711200000/mock/video17.mp4",
                thumbnail: "https://i.ibb.co/S7qM0zV/api-testing-postman.jpg",
                duration: 1300, 
                views: 3300,
                isPublished: true,
                owner: mockUserId
            },
            {
                title: "Functional Programming Concepts in JavaScript",
                description: "Understand immutability, pure functions, composition, and currying to write cleaner, more testable JavaScript code.",
                videoFile: "https://res.cloudinary.com/durgz7uis/image/upload/v1711200000/mock/video18.mp4",
                thumbnail: "https://i.ibb.co/D8G3r4b/functional-js.jpg",
                duration: 1000, 
                views: 22000,
                isPublished: true,
                owner: mockUserId
            },
            {
                title: "Kubernetes Basics: Getting Started with Container Orchestration",
                description: "An introductory guide to Kubernetes: pods, deployments, services, and running your first containerized application.",
                videoFile: "https://res.cloudinary.com/durgz7uis/image/upload/v1711200000/mock/video19.mp4",
                thumbnail: "https://i.ibb.co/p3qT6Fp/kubernetes-basics.jpg",
                duration: 2800, 
                views: 7500,
                isPublished: true,
                owner: mockUserId
            },
            {
                title: "Design Patterns in Python: Factory and Singleton",
                description: "Explore common software design patterns and how to implement them effectively in Python for object-oriented programming.",
                videoFile: "https://res.cloudinary.com/durgz7uis/image/upload/v1711200000/mock/video20.mp4",
                thumbnail: "https://i.ibb.co/hC4Y847/python-patterns.jpg",
                duration: 950, 
                views: 14200,
                isPublished: true,
                owner: mockUserId
            },
            // --- NEW VIDEOS (21-25) ---
            {
                title: "TypeScript for JavaScript Developers: Migration Guide",
                description: "A full guide on migrating an existing large JavaScript codebase to TypeScript for improved tooling and reduced bugs.",
                videoFile: "https://res.cloudinary.com/durgz7uis/image/upload/v1711200000/mock/video21.mp4",
                thumbnail: "https://i.ibb.co/L9hV7Fm/typescript-migration.jpg",
                duration: 1500, // 25 min
                views: 15500,
                isPublished: true,
                owner: mockUserId
            },
            {
                title: "Docker Containers Explained in 10 Minutes",
                description: "Everything you need to know about containers, images, and why Docker is essential for modern development workflow.",
                videoFile: "https://res.cloudinary.com/durgz7uis/image/upload/v1711200000/mock/video22.mp4",
                thumbnail: "https://i.ibb.co/wJ2p9Gk/docker-quick.jpg",
                duration: 600, // 10 min
                views: 98000,
                isPublished: true,
                owner: mockUserId
            },
            {
                title: "Introduction to Machine Learning with Python",
                description: "The first steps into ML: setting up environments, basic algorithms (linear regression), and using scikit-learn.",
                videoFile: "https://res.cloudinary.com/durgz7uis/image/upload/v1711200000/mock/video23.mp4",
                thumbnail: "https://i.ibb.co/3s8R4tQ/machine-learning-python.jpg",
                duration: 3200, // 53 min 20 sec
                views: 4500,
                isPublished: true,
                owner: mockUserId
            },
            {
                title: "Frontend Testing Strategies: Jest, React Testing Library",
                description: "Learn effective unit, integration, and end-to-end testing practices for building resilient frontend applications.",
                videoFile: "https://res.cloudinary.com/durgz7uis/image/upload/v1711200000/mock/video24.mp4",
                thumbnail: "https://i.ibb.co/q50Q5v5/frontend-testing.jpg",
                duration: 1400, // 23 min 20 sec
                views: 11000,
                isPublished: true,
                owner: mockUserId
            },
            {
                title: "Building a Minimalist Design System with Tailwind CSS",
                description: "How to use Tailwind to create reusable components, manage spacing scales, and maintain design consistency across large projects.",
                videoFile: "https://res.cloudinary.com/durgz7uis/image/upload/v1711200000/mock/video25.mp4",
                thumbnail: "https://i.ibb.co/k2pD9g4/design-system-tailwind.jpg",
                duration: 900, // 15 min
                views: 25000,
                isPublished: true,
                owner: mockUserId
            }
        ];

        let insertedCount = 0;
        for (const videoData of mockVideos) {
            // Check if video exists by title to prevent duplicates
            const existingVideo = await Video.findOne({ title: videoData.title });
            if (!existingVideo) {
                await Video.create(videoData);
                insertedCount++;
            }
        }

        if (insertedCount > 0) {
            console.log(`Successfully inserted ${insertedCount} new mock videos (Total now up to 25).`);
        } else {
            console.log("Mock videos already exist. No new videos inserted.");
        }


    } catch (error) {
        console.error("Database Seeding Failed:", error);
        process.exit(1);
    } finally {
        await mongoose.connection.close();
        console.log("Seeding complete. MongoDB connection closed.");
    }
}

seedDatabase();