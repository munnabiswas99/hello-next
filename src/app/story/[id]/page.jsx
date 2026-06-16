import React from "react";

const StoryDetails = async ({ params }) => {
  const { id } = await params;
  console.log(id);
  const stories = [
    {
      id: 1,
      name: "Arman Hossain",
      designation: "Frontend Developer",
      company: "TechNova Solutions",
      experience: "3 years",
      skills: ["JavaScript", "React", "Next.js", "Tailwind CSS"],
      story:
        "Arman started learning web development during his university days. Through continuous practice and building projects, he became a skilled frontend developer.",
      about:
        "Arman is a passionate frontend developer from Bangladesh who loves building modern and responsive web applications.",
      image: "https://randomuser.me/api/portraits/men/11.jpg",
    },
    {
      id: 2,
      name: "Sara Ahmed",
      designation: "Full Stack Developer",
      company: "BrightByte Labs",
      experience: "4 years",
      skills: ["React", "Node.js", "MongoDB", "Express.js"],
      story:
        "Sara began her journey as a frontend developer and gradually mastered backend technologies to become a full stack engineer.",
      about:
        "Sara enjoys creating scalable web applications and solving complex technical challenges.",
      image: "https://randomuser.me/api/portraits/women/12.jpg",
    },
    {
      id: 3,
      name: "Tanvir Rahman",
      designation: "Backend Developer",
      company: "CodeSphere Ltd",
      experience: "5 years",
      skills: ["Node.js", "Express.js", "PostgreSQL", "Docker"],
      story:
        "Tanvir focused on server-side technologies and built several high-performance APIs for enterprise applications.",
      about:
        "A dedicated backend developer with expertise in database design and cloud deployment.",
      image: "https://randomuser.me/api/portraits/men/13.jpg",
    },
    {
      id: 4,
      name: "Nusrat Jahan",
      designation: "UI/UX Designer",
      company: "PixelCraft Studio",
      experience: "3 years",
      skills: ["Figma", "Adobe XD", "Wireframing", "Prototyping"],
      story:
        "Nusrat developed a passion for user-centered design and now creates engaging digital experiences.",
      about:
        "She focuses on intuitive interfaces and seamless user experiences.",
      image: "https://randomuser.me/api/portraits/women/14.jpg",
    },
    {
      id: 5,
      name: "Mahin Islam",
      designation: "DevOps Engineer",
      company: "CloudWave Technologies",
      experience: "6 years",
      skills: ["AWS", "Docker", "Kubernetes", "CI/CD"],
      story:
        "Mahin started as a system administrator and transitioned into DevOps engineering.",
      about:
        "Experienced in automating infrastructure and managing cloud environments.",
      image: "https://randomuser.me/api/portraits/men/15.jpg",
    },
    {
      id: 6,
      name: "Farzana Akter",
      designation: "Mobile App Developer",
      company: "AppVerse Ltd",
      experience: "4 years",
      skills: ["Flutter", "Dart", "Firebase", "REST API"],
      story:
        "Farzana built her first mobile application during university and has since developed multiple production apps.",
      about:
        "Passionate about creating beautiful and performant mobile applications.",
      image: "https://randomuser.me/api/portraits/women/16.jpg",
    },
    {
      id: 7,
      name: "Rakib Hasan",
      designation: "Software Engineer",
      company: "InnovateX",
      experience: "5 years",
      skills: ["Java", "Spring Boot", "Microservices", "MySQL"],
      story:
        "Rakib has worked on large-scale enterprise software solutions across multiple industries.",
      about:
        "A software engineer who enjoys designing reliable and maintainable systems.",
      image: "https://randomuser.me/api/portraits/men/17.jpg",
    },
    {
      id: 8,
      name: "Mim Chowdhury",
      designation: "Data Analyst",
      company: "Insight Analytics",
      experience: "3 years",
      skills: ["Python", "SQL", "Power BI", "Excel"],
      story:
        "Mim discovered her passion for data during research projects and pursued a career in analytics.",
      about: "Focused on turning raw data into actionable business insights.",
      image: "https://randomuser.me/api/portraits/women/18.jpg",
    },
    {
      id: 9,
      name: "Shakib Al Hasan",
      designation: "Machine Learning Engineer",
      company: "AI Vision Labs",
      experience: "4 years",
      skills: ["Python", "TensorFlow", "PyTorch", "Computer Vision"],
      story:
        "Shakib became interested in artificial intelligence through academic research and practical projects.",
      about:
        "Specialized in machine learning and computer vision applications.",
      image: "https://randomuser.me/api/portraits/men/19.jpg",
    },
    {
      id: 10,
      name: "Tania Sultana",
      designation: "Cyber Security Specialist",
      company: "SecureNet Solutions",
      experience: "5 years",
      skills: [
        "Network Security",
        "Ethical Hacking",
        "SIEM",
        "Risk Assessment",
      ],
      story:
        "Tania developed a strong interest in cyber security and now helps organizations protect their digital assets.",
      about:
        "Experienced in identifying vulnerabilities and strengthening security infrastructures.",
      image: "https://randomuser.me/api/portraits/women/20.jpg",
    },
  ];
  const story = stories.find((story) => story.id == id);

  if (!story) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h1 className="text-3xl font-bold text-red-500">Story Not Found</h1>
      </div>
    );
  }

  return (
    <section className="max-w-5xl mx-auto px-4 py-16">
      <div className="rounded-3xl shadow-lg overflow-hidden">
        {/* Hero Section */}
        <div className="md:flex">
          <div className="md:w-1/3">
            <img
              src={story.image}
              alt={story.name}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="md:w-2/3 p-8">
            <h1 className="text-4xl font-bold mb-2">{story.name}</h1>

            <p className="text-xl text-primary font-medium">
              {story.designation}
            </p>

            <p className="text-gray-500 mt-1">{story.company}</p>

            <div className="mt-4">
              <span className="font-semibold">Experience:</span>{" "}
              {story.experience}
            </div>

            <div className="flex flex-wrap gap-2 mt-6">
              {story.skills.map((skill, index) => (
                <span
                  key={index}
                  className="px-4 py-2 rounded-full bg-primary/10 text-primary text-sm"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* About */}
        <div className="p-8 border-t">
          <h2 className="text-2xl font-bold mb-4">About</h2>

          <p className="text-gray-700 leading-relaxed">{story.about}</p>
        </div>

        {/* Success Story */}
        <div className="p-8 border-t">
          <h2 className="text-2xl font-bold mb-4">Success Story</h2>

          <p className="text-gray-700 leading-8">{story.story}</p>
        </div>
      </div>
    </section>
  );
};

export default StoryDetails;
