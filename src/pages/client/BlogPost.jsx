import React from "react";
import { useParams, Link } from "react-router-dom";
import { Card, Button } from "../../components/common";
import { blogPosts } from "../../data/mockData";

const BlogPost = () => {
  const { id } = useParams();
  const currentPost = blogPosts.find((post) => post.id === parseInt(id));

  if (!currentPost) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-mono text-2xl font-bold text-black mb-4">
            Post Not Found
          </h1>
          <p className="font-mono text-black mb-4">
            The blog post you're looking for doesn't exist.
          </p>
          <Link to="/blog">
            <Button variant="secondary">Back to Blog</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Back to Blog */}
        <div className="mb-8">
          <Link
            to="/blog"
            className="inline-flex items-center font-mono text-black hover:text-gray-600 border-b border-transparent hover:border-black transition-colors"
          >
            <span className="mr-2">←</span>
            Back to Blog
          </Link>
        </div>

        {/* Article Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <span className="font-mono text-sm text-black">
              {new Date(currentPost.date).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </span>
            {currentPost.featured && (
              <span className="px-2 py-1 bg-black text-white text-xs font-mono font-bold">
                FEATURED
              </span>
            )}
          </div>

          <h1 className="font-mono text-3xl md:text-4xl font-bold text-black mb-4 border-b-2 border-black pb-4">
            {currentPost.title}
          </h1>

          <div className="flex items-center justify-between">
            <p className="font-mono text-black">
              By <span className="font-bold">{currentPost.author}</span>
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="px-2 py-1 border-2 border-black text-black text-xs font-mono font-bold">
                {currentPost.category}
              </span>
              <span className="px-2 py-1 border-2 border-black text-black text-xs font-mono font-bold">
                {currentPost.readTime}
              </span>
            </div>
          </div>
        </div>

        {/* Article Image */}
        <div className="mb-8">
          <div className="w-full h-64 border-2 border-black overflow-hidden">
            {currentPost.image ? (
              <img
                className="w-full h-full object-cover"
                src={currentPost.image}
                alt={currentPost.title}
                onError={(e) => {
                  e.target.src =
                    "https://www.ucheck.co.uk/wp-content/uploads/mental-health-2313426_1280.png";
                }}
              />
            ) : (
              <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                <span className="font-mono text-gray-500 text-lg">
                  Article Image
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Article Content */}
        <Card className="mb-8">
          <div className="prose prose-lg max-w-none">
            {currentPost.content.split("\n").map((paragraph, index) => {
              if (paragraph.trim() === "") return <br key={index} />;

              // Handle headers
              if (paragraph.startsWith("## ")) {
                return (
                  <h2
                    key={index}
                    className="font-mono text-2xl font-bold text-black mb-4 mt-8 border-b-2 border-black pb-2"
                  >
                    {paragraph.replace("## ", "")}
                  </h2>
                );
              }

              if (paragraph.startsWith("### ")) {
                return (
                  <h3
                    key={index}
                    className="font-mono text-xl font-bold text-black mb-3 mt-6"
                  >
                    {paragraph.replace("### ", "")}
                  </h3>
                );
              }

              // Handle numbered lists
              if (paragraph.match(/^\d+\./)) {
                return (
                  <div key={index} className="flex items-start mb-2">
                    <span className="font-mono font-bold text-black mr-2">
                      {paragraph.split(".")[0]}.
                    </span>
                    <span className="font-mono text-black">
                      {paragraph.split(". ").slice(1).join(". ")}
                    </span>
                  </div>
                );
              }

              // Handle bullet points
              if (paragraph.startsWith("- ")) {
                return (
                  <div key={index} className="flex items-start mb-2">
                    <span className="w-2 h-2 bg-black mr-3 mt-2"></span>
                    <span className="font-mono text-black">
                      {paragraph.replace("- ", "")}
                    </span>
                  </div>
                );
              }

              // Regular paragraphs
              return (
                <p
                  key={index}
                  className="font-mono text-black mb-4 leading-relaxed"
                >
                  {paragraph}
                </p>
              );
            })}
          </div>
        </Card>

        {/* Author Bio */}
        <Card className="mb-8">
          <h3 className="font-mono text-xl font-bold text-black mb-4 border-b-2 border-black pb-2">
            About the Author
          </h3>
          <div className="flex items-start space-x-4">
            <div className="w-16 h-16 bg-gray-200 border-2 border-black flex items-center justify-center">
              <span className="text-2xl">👩‍⚕️</span>
            </div>
            <div>
              <h4 className="font-mono font-bold text-black mb-2">Dr. Obi</h4>
              <p className="font-mono text-black text-sm">
                Licensed Clinical Psychologist with over 15 years of experience
                in helping individuals overcome mental health challenges.
                Specializing in trauma therapy, anxiety, and depression
                treatment.
              </p>
            </div>
          </div>
        </Card>

        {/* Related Articles */}
        <div className="mb-8">
          <h3 className="font-mono text-xl font-bold text-black mb-4 border-b-2 border-black pb-2">
            Related Articles
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {blogPosts
              .filter(
                (post) =>
                  post.id !== currentPost.id &&
                  post.category === currentPost.category
              )
              .slice(0, 2)
              .map((post) => (
                <Card key={post.id}>
                  {/* Related Article Image */}
                  <div className="w-full h-32 border-2 border-black overflow-hidden mb-3">
                    {post.image ? (
                      <img
                        className="w-full h-full object-cover"
                        src={post.image}
                        alt={post.title}
                        onError={(e) => {
                          e.target.src =
                            "https://www.ucheck.co.uk/wp-content/uploads/mental-health-2313426_1280.png";
                        }}
                      />
                    ) : (
                      <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                        <img
                          className="w-full h-full object-cover"
                          src="https://www.ucheck.co.uk/wp-content/uploads/mental-health-2313426_1280.png"
                          alt="mental health"
                        />
                      </div>
                    )}
                  </div>
                  <h4 className="font-mono font-bold text-black mb-2">
                    {post.title}
                  </h4>
                  <p className="font-mono text-black text-sm mb-3">
                    {post.excerpt}
                  </p>
                  <Link
                    to={`/blog/${post.id}`}
                    className="font-mono text-black border-b border-transparent hover:border-black transition-colors text-sm"
                  >
                    Read More →
                  </Link>
                </Card>
              ))}
          </div>
        </div>

        {/* Call to Action */}
        <Card className="text-center">
          <h3 className="font-mono text-xl font-bold text-black mb-4 border-b-2 border-black pb-2">
            Need Professional Support?
          </h3>
          <p className="font-mono text-black mb-6">
            If you're struggling with mental health challenges, professional
            help is available. Don't hesitate to reach out for support.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/booking">
              <Button variant="primary">Schedule Consultation</Button>
            </Link>
            <Link to="/contact">
              <Button variant="secondary">Contact Dr. Obi</Button>
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default BlogPost;
