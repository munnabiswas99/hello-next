import Link from "next/link";
import React from "react";

const StoryCard = ({ story }) => {
  const {
    name,
    designation,
    company,
    experience,
    skills,
    about,
    image,
  } = story;

  return (
    <div className="rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300">
      <img
        src={image}
        alt={name}
        className="w-full h-64 object-cover"
      />

      <div className="p-6">
        <h2 className="text-xl font-bold">{name}</h2>

        <p className="text-primary font-medium">{designation}</p>

        <p className="text-sm text-gray-500 mb-2">{company}</p>

        <p className="text-sm mb-4">
          <span className="font-semibold">Experience:</span> {experience}
        </p>

        <div className="flex flex-wrap gap-2 mb-4">
          {skills.map((skill, index) => (
            <span
              key={index}
              className="px-3 py-1 bg-primary/10 text-primary text-xs rounded-full"
            >
              {skill}
            </span>
          ))}
        </div>

        <p className="text-gray-600 text-sm line-clamp-4">
          {about}
        </p>
      </div>
      <Link href={`/story/${story.id}`}>See Details</Link>
    </div>
  );
};

export default StoryCard;