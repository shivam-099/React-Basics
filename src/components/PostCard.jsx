// 8. Like and Dislike Cards

// Create a reusable `PostCard` component that displays a post title and description. Add Like and Dislike buttons with separate counters for each post. Display at least 3 posts using props and state.


import { useState } from "react";

const PostCard = ({ title, description }) => {

    const [likes, setLikes] = useState(0);
    const [dislikes, setDislikes] = useState(0);

    return (
        <div className="border border-gray-300 rounded-lg p-5 m-4">

            <h2 className="text-xl font-bold mb-2">
                {title}
            </h2>

            <p className="text-gray-600 mb-4">
                {description}
            </p>

            <div className="flex gap-4">

                <button
                    onClick={() => setLikes(likes + 1)}
                    className="border px-4 py-2 rounded-md hover:bg-green-100"
                >
                    Like ({likes})
                </button>

                <button
                    onClick={() => setDislikes(dislikes + 1)}
                    className="border px-4 py-2 rounded-md hover:bg-red-100"
                >
                    Dislike ({dislikes})
                </button>

            </div>

        </div>
    );
};

export default PostCard;