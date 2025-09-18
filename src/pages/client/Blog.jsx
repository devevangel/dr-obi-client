import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Card, Input, Select, Button } from "../../components/common";
import { blogPosts } from "../../data/mockData";

const Blog = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");

  // Get all unique categories from posts
  const allCategories = [...new Set(blogPosts.map((post) => post.category))];

  // Filter posts based on search term and selected category
  const filteredPosts = blogPosts.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      !selectedCategory || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="font-mono text-4xl md:text-5xl font-bold text-black mb-6 border-b-2 border-black pb-4">
            Blog & Resources
          </h1>
          <p className="font-mono text-xl text-black max-w-3xl mx-auto">
            Insights, tips, and resources to support your mental health journey.
          </p>
        </div>

        {/* Search and Filter */}
        <div className="mb-8">
          <Card>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Search */}
              <Input
                label="Search Posts"
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by title or content..."
              />

              {/* Category Filter */}
              <Select
                label="Filter by Category"
                options={[
                  { value: "", label: "All Categories" },
                  ...allCategories.map((category) => ({
                    value: category,
                    label: category,
                  })),
                ]}
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
              />
            </div>
          </Card>
        </div>

        {/* Featured Post */}
        {filteredPosts.length > 0 && (
          <div className="mb-12">
            <h2 className="font-mono text-2xl font-bold text-black mb-6 border-b-2 border-black pb-2">
              Featured Article
            </h2>
            {(() => {
              const featuredPost =
                filteredPosts.find((post) => post.featured) || filteredPosts[0];
              return (
                <Card className="mb-6">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div>
                      <div className="flex items-center mb-3">
                        <span className="px-2 py-1 bg-black text-white text-xs font-mono font-bold">
                          FEATURED
                        </span>
                        <span className="ml-3 font-mono text-sm text-black">
                          {new Date(featuredPost.date).toLocaleDateString(
                            "en-US",
                            {
                              year: "numeric",
                              month: "long",
                              day: "numeric",
                            }
                          )}
                        </span>
                      </div>
                      <h3 className="font-mono text-2xl font-bold text-black mb-3">
                        {featuredPost.title}
                      </h3>
                      <p className="font-mono text-black mb-4">
                        {featuredPost.excerpt}
                      </p>
                      <div className="flex flex-wrap gap-2 mb-4">
                        <span className="px-2 py-1 border-2 border-black text-black text-xs font-mono font-bold">
                          {featuredPost.category}
                        </span>
                        <span className="px-2 py-1 border-2 border-black text-black text-xs font-mono font-bold">
                          {featuredPost.readTime}
                        </span>
                      </div>
                      <Link to={`/blog/${featuredPost.id}`}>
                        <Button variant="primary">Read More</Button>
                      </Link>
                    </div>
                    <div className="flex items-center justify-center">
                      <div className="w-full h-48 border-2 border-black overflow-hidden">
                        {featuredPost.image ? (
                          <img
                            className="w-full h-full object-cover"
                            src={featuredPost.image}
                            alt={featuredPost.title}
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
                    </div>
                  </div>
                </Card>
              );
            })()}
          </div>
        )}

        {/* All Posts */}
        <div>
          <h2 className="font-mono text-2xl font-bold text-black mb-6 border-b-2 border-black pb-2">
            All Articles
          </h2>

          {filteredPosts.length === 0 ? (
            <Card className="text-center py-12">
              <p className="font-mono text-black text-lg">
                No posts found matching your criteria.
              </p>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPosts.map((post) => (
                <Card key={post.id} className="h-full flex flex-col">
                  {/* Blog Image */}
                  <div className="w-full h-48 border-2 border-black overflow-hidden mb-4">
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

                  <div className="flex-grow">
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-mono text-sm text-black">
                        {new Date(post.date).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </span>
                      {post.featured && (
                        <span className="px-2 py-1 bg-black text-white text-xs font-mono font-bold">
                          FEATURED
                        </span>
                      )}
                    </div>

                    <h3 className="font-mono text-lg font-bold text-black mb-3 border-b-2 border-black pb-2">
                      {post.title}
                    </h3>

                    <p className="font-mono text-black mb-4 flex-grow">
                      {post.excerpt}
                    </p>

                    <div className="flex flex-wrap gap-1 mb-4">
                      <span className="px-2 py-1 border border-black text-black text-xs font-mono">
                        {post.category}
                      </span>
                      <span className="px-2 py-1 border border-black text-black text-xs font-mono">
                        {post.readTime}
                      </span>
                    </div>
                  </div>

                  <Link to={`/blog/${post.id}`}>
                    <Button variant="secondary" className="w-full">
                      Read Article
                    </Button>
                  </Link>
                </Card>
              ))}
            </div>
          )}
        </div>

        {/* Resources Section */}
        <div className="mt-16">
          <h2 className="font-mono text-2xl font-bold text-black mb-6 border-b-2 border-black pb-2">
            Resources
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <h3 className="font-mono text-xl font-bold text-black mb-3 border-b-2 border-black pb-2">
                Crisis Resources
              </h3>
              <ul className="space-y-2 font-mono text-black">
                <li>• National Suicide Prevention Lifeline: 988</li>
                <li>• Crisis Text Line: Text HOME to 741741</li>
                <li>• National Domestic Violence Hotline: 1-800-799-7233</li>
                <li>• Substance Abuse Hotline: 1-800-662-4357</li>
              </ul>
            </Card>

            <Card>
              <h3 className="font-mono text-xl font-bold text-black mb-3 border-b-2 border-black pb-2">
                Mental Health Resources
              </h3>
              <ul className="space-y-2 font-mono text-black">
                <li>• National Alliance on Mental Illness (NAMI)</li>
                <li>• Mental Health America</li>
                <li>• American Psychological Association</li>
                <li>• Psychology Today Therapist Finder</li>
              </ul>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Blog;
