import React, { useState, useEffect } from "react";
import {
  Button,
  Card,
  Input,
  Modal,
  LoadingSpinner,
} from "../../components/common";
import { toast } from "react-hot-toast";
import { adminBlogPosts } from "../../data/mockData";

const BlogManagement = () => {
  const [posts, setPosts] = useState(adminBlogPosts);
  const [currentPost, setCurrentPost] = useState(null);
  const [loading, setLoading] = useState(false);
  // const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const [selectedPost, setSelectedPost] = useState(null);
  const [newPost, setNewPost] = useState({
    title: "",
    excerpt: "",
    content: "",
    tags: "",
    featured: false,
    status: "draft",
    image: "",
  });

  const filteredPosts = posts.filter(
    (post) =>
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.tags.some((tag) =>
        tag.toLowerCase().includes(searchTerm.toLowerCase())
      )
  );

  const handleAddPost = () => {
    const postData = {
      ...newPost,
      id: Date.now(), // Simple ID generation
      tags: newPost.tags
        .split(",")
        .map((tag) => tag.trim())
        .filter((tag) => tag),
      publishedAt: new Date().toISOString(),
    };

    setLoading(true);
    setTimeout(() => {
      setPosts([postData, ...posts]);
      setLoading(false);
      toast.success("Blog post created successfully");
      setShowAddModal(false);
      setNewPost({
        title: "",
        excerpt: "",
        content: "",
        tags: "",
        featured: false,
        status: "draft",
        image: "",
      });
    }, 1000);
  };

  const handleEditPost = (post) => {
    setSelectedPost({
      ...post,
      tags: post.tags.join(", "),
    });
    setShowEditModal(true);
  };

  const handleUpdatePost = () => {
    const postData = {
      ...selectedPost,
      tags: selectedPost.tags
        .split(",")
        .map((tag) => tag.trim())
        .filter((tag) => tag),
    };

    setLoading(true);
    setTimeout(() => {
      setPosts(
        posts.map((post) => (post.id === selectedPost.id ? postData : post))
      );
      setLoading(false);
      toast.success("Blog post updated successfully");
      setShowEditModal(false);
      setSelectedPost(null);
    }, 1000);
  };

  const handleDeletePost = (postId) => {
    if (window.confirm("Are you sure you want to delete this blog post?")) {
      setLoading(true);
      setTimeout(() => {
        setPosts(posts.filter((post) => post.id !== postId));
        setLoading(false);
        toast.success("Blog post deleted successfully");
      }, 1000);
    }
  };

  const handlePreviewPost = (postId) => {
    const post = posts.find((p) => p.id === postId);
    if (post) {
      setCurrentPost(post);
      setShowPreviewModal(true);
    } else {
      toast.error("Blog post not found");
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "published":
        return "bg-green-100 text-green-800";
      case "draft":
        return "bg-yellow-100 text-yellow-800";
      case "archived":
        return "bg-gray-100 text-gray-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold border-2 border-black p-2">
          Blog Management
        </h1>
        <Button onClick={() => setShowAddModal(true)} variant="primary">
          Create New Post
        </Button>
      </div>

      {/* Search */}
      <Card>
        <div className="flex items-center space-x-4">
          <Input
            type="text"
            placeholder="Search posts by title, excerpt, or tags..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1"
          />
          <span className="text-sm text-gray-600">
            {filteredPosts.length} post(s) found
          </span>
        </div>
      </Card>

      {/* Posts List */}
      <Card>
        <h2 className="text-lg font-semibold mb-4 border-b-2 border-black pb-2">
          All Blog Posts
        </h2>

        {filteredPosts.length === 0 ? (
          <p className="text-gray-600 p-8 text-center border-2 border-dashed border-gray-300">
            No blog posts found
          </p>
        ) : (
          <div className="space-y-4">
            {filteredPosts.map((post) => (
              <div key={post.id} className="p-4 border-2 border-black">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <h3 className="font-semibold text-lg">{post.title}</h3>
                      {post.featured && (
                        <span className="px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded">
                          Featured
                        </span>
                      )}
                      <span
                        className={`px-2 py-1 text-xs rounded ${getStatusColor(
                          post.status
                        )}`}
                      >
                        {post.status}
                      </span>
                    </div>
                    <p className="text-gray-600 mb-2">{post.excerpt}</p>
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <span>
                        Published:{" "}
                        {new Date(post.publishedAt).toLocaleDateString()}
                      </span>
                      <span>Tags: {post.tags.join(", ")}</span>
                    </div>
                  </div>
                  <div className="flex space-x-2 ml-4">
                    <Button
                      onClick={() => handlePreviewPost(post.id)}
                      variant="outline"
                      size="sm"
                    >
                      Preview
                    </Button>
                    <Button
                      onClick={() => handleEditPost(post)}
                      variant="outline"
                      size="sm"
                    >
                      Edit
                    </Button>
                    <Button
                      onClick={() => handleDeletePost(post.id)}
                      variant="danger"
                      size="sm"
                    >
                      Delete
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      {/* Add Post Modal */}
      <Modal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        title="Create New Blog Post"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Title</label>
            <Input
              value={newPost.title}
              onChange={(e) =>
                setNewPost({ ...newPost, title: e.target.value })
              }
              placeholder="Enter blog post title"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Excerpt</label>
            <textarea
              className="w-full p-2 border-2 border-black rounded"
              rows="3"
              value={newPost.excerpt}
              onChange={(e) =>
                setNewPost({ ...newPost, excerpt: e.target.value })
              }
              placeholder="Enter a brief excerpt"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Content</label>
            <textarea
              className="w-full p-2 border-2 border-black rounded"
              rows="8"
              value={newPost.content}
              onChange={(e) =>
                setNewPost({ ...newPost, content: e.target.value })
              }
              placeholder="Enter blog post content (supports basic markdown)"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Tags</label>
            <Input
              value={newPost.tags}
              onChange={(e) => setNewPost({ ...newPost, tags: e.target.value })}
              placeholder="Enter tags separated by commas"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Image URL</label>
            <Input
              value={newPost.image}
              onChange={(e) =>
                setNewPost({ ...newPost, image: e.target.value })
              }
              placeholder="Enter image URL"
            />
            {newPost.image && (
              <div className="mt-2">
                <img
                  src={newPost.image}
                  alt="Preview"
                  className="w-32 h-20 object-cover border-2 border-black rounded"
                  onError={(e) => {
                    e.target.style.display = "none";
                  }}
                />
              </div>
            )}
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center">
              <input
                type="checkbox"
                checked={newPost.featured}
                onChange={(e) =>
                  setNewPost({ ...newPost, featured: e.target.checked })
                }
                className="w-4 h-4 mr-2"
              />
              <label className="text-sm font-medium">Featured Post</label>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Status</label>
              <select
                value={newPost.status}
                onChange={(e) =>
                  setNewPost({ ...newPost, status: e.target.value })
                }
                className="w-full p-2 border-2 border-black rounded"
              >
                <option value="draft">Draft</option>
                <option value="published">Published</option>
                <option value="archived">Archived</option>
              </select>
            </div>
          </div>
          <div className="flex justify-end space-x-2">
            <Button onClick={() => setShowAddModal(false)} variant="outline">
              Cancel
            </Button>
            <Button onClick={handleAddPost} variant="primary">
              Create Post
            </Button>
          </div>
        </div>
      </Modal>

      {/* Edit Post Modal */}
      <Modal
        isOpen={showEditModal}
        onClose={() => setShowEditModal(false)}
        title="Edit Blog Post"
      >
        {selectedPost && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Title</label>
              <Input
                value={selectedPost.title}
                onChange={(e) =>
                  setSelectedPost({ ...selectedPost, title: e.target.value })
                }
                placeholder="Enter blog post title"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Excerpt</label>
              <textarea
                className="w-full p-2 border-2 border-black rounded"
                rows="3"
                value={selectedPost.excerpt}
                onChange={(e) =>
                  setSelectedPost({ ...selectedPost, excerpt: e.target.value })
                }
                placeholder="Enter a brief excerpt"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Content</label>
              <textarea
                className="w-full p-2 border-2 border-black rounded"
                rows="8"
                value={selectedPost.content}
                onChange={(e) =>
                  setSelectedPost({ ...selectedPost, content: e.target.value })
                }
                placeholder="Enter blog post content (supports basic markdown)"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Tags</label>
              <Input
                value={selectedPost.tags}
                onChange={(e) =>
                  setSelectedPost({ ...selectedPost, tags: e.target.value })
                }
                placeholder="Enter tags separated by commas"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">
                Image URL
              </label>
              <Input
                value={selectedPost.image || ""}
                onChange={(e) =>
                  setSelectedPost({ ...selectedPost, image: e.target.value })
                }
                placeholder="Enter image URL"
              />
              {selectedPost.image && (
                <div className="mt-2">
                  <img
                    src={selectedPost.image}
                    alt="Preview"
                    className="w-32 h-20 object-cover border-2 border-black rounded"
                    onError={(e) => {
                      e.target.style.display = "none";
                    }}
                  />
                </div>
              )}
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center">
                <input
                  type="checkbox"
                  checked={selectedPost.featured}
                  onChange={(e) =>
                    setSelectedPost({
                      ...selectedPost,
                      featured: e.target.checked,
                    })
                  }
                  className="w-4 h-4 mr-2"
                />
                <label className="text-sm font-medium">Featured Post</label>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Status</label>
                <select
                  value={selectedPost.status}
                  onChange={(e) =>
                    setSelectedPost({ ...selectedPost, status: e.target.value })
                  }
                  className="w-full p-2 border-2 border-black rounded"
                >
                  <option value="draft">Draft</option>
                  <option value="published">Published</option>
                  <option value="archived">Archived</option>
                </select>
              </div>
            </div>
            <div className="flex justify-end space-x-2">
              <Button onClick={() => setShowEditModal(false)} variant="outline">
                Cancel
              </Button>
              <Button onClick={handleUpdatePost} variant="primary">
                Update Post
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* Preview Modal */}
      <Modal
        isOpen={showPreviewModal}
        onClose={() => setShowPreviewModal(false)}
        title="Blog Post Preview"
      >
        {currentPost && (
          <div className="space-y-4">
            <div>
              <h1 className="text-2xl font-bold mb-2">{currentPost.title}</h1>
              <div className="flex items-center space-x-4 text-sm text-gray-600 mb-4">
                <span>
                  Published:{" "}
                  {new Date(currentPost.publishedAt).toLocaleDateString()}
                </span>
                <span>Tags: {currentPost.tags.join(", ")}</span>
              </div>
              {currentPost.image && (
                <div className="mb-4">
                  <img
                    src={currentPost.image}
                    alt={currentPost.title}
                    className="w-full h-64 object-cover border-2 border-black rounded"
                    onError={(e) => {
                      e.target.style.display = "none";
                    }}
                  />
                </div>
              )}
              <div className="prose max-w-none">
                <p className="text-lg text-gray-700 mb-4">
                  {currentPost.excerpt}
                </p>
                <div className="whitespace-pre-wrap">{currentPost.content}</div>
              </div>
            </div>
            <div className="flex justify-end">
              <Button
                onClick={() => setShowPreviewModal(false)}
                variant="outline"
              >
                Close
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default BlogManagement;
