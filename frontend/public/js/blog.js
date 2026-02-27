document.addEventListener("DOMContentLoaded", function () {

    const blogContainer = document.getElementById("blog-posts-container");
    const paginationContainer = document.getElementById("blog-pagination");
    const recentPostsContainer = document.getElementById("recent-posts");
    const searchForm = document.getElementById("blogSearchForm");

    if (!blogContainer || !paginationContainer) return;

    const POSTS_PER_PAGE = 6;
    let currentPage = 1;

    // 🔥 STATIC BLOG DATA
    const allBlogs = [
        {
            title: "Cyber Security Fundamentals",
            excerpt: "Learn the basics of cyber security and protect digital systems.",
            featuredImage: "https://via.placeholder.com/800x400?text=Cyber+Security",
            readTime: 5,
            views: 120,
            slug: "cyber-security",
            category: "Technology",
            createdAt: "2026-02-20"
        },
        {
            title: "Full Stack Developer Roadmap",
            excerpt: "Step by step roadmap to become a full stack developer.",
            featuredImage: "https://via.placeholder.com/800x400?text=Full+Stack",
            readTime: 7,
            views: 90,
            slug: "full-stack-roadmap",
            category: "Learning",
            createdAt: "2026-02-18"
        },
        {
            title: "How to Start Career in Data Science",
            excerpt: "Beginner friendly guide to start your data science journey.",
            featuredImage: "https://via.placeholder.com/800x400?text=Data+Science",
            readTime: 6,
            views: 80,
            slug: "data-science-career",
            category: "Career",
            createdAt: "2026-02-15"
        }
    ];

    let filteredBlogs = [...allBlogs];

    function renderBlogs() {

        if (!filteredBlogs.length) {
            blogContainer.innerHTML = `<p>No blogs found.</p>`;
            return;
        }

        const start = (currentPage - 1) * POSTS_PER_PAGE;
        const end = start + POSTS_PER_PAGE;
        const blogsToShow = filteredBlogs.slice(start, end);

        blogContainer.innerHTML = blogsToShow.map(blog => `
            <div class="card mb-4 shadow-sm">
                <img src="${blog.featuredImage}" class="card-img-top" alt="${blog.title}">
                <div class="card-body">
                    <h5>${blog.title}</h5>
                    <p>${blog.excerpt}</p>
                    <small>${blog.readTime} min read • ${blog.views} views</small>
                </div>
            </div>
        `).join("");
    }

    function renderPagination() {

        const totalPages = Math.ceil(filteredBlogs.length / POSTS_PER_PAGE);
        paginationContainer.innerHTML = "";

        for (let i = 1; i <= totalPages; i++) {
            const li = document.createElement("li");
            li.className = `page-item ${i === currentPage ? "active" : ""}`;

            const button = document.createElement("button");
            button.className = "page-link";
            button.textContent = i;
            button.addEventListener("click", function () {
                currentPage = i;
                renderBlogs();
                renderPagination();
            });

            li.appendChild(button);
            paginationContainer.appendChild(li);
        }
    }

    if (searchForm) {
        searchForm.addEventListener("submit", function (e) {
            e.preventDefault();

            const query = document.getElementById("blogSearchInput").value.toLowerCase();

            filteredBlogs = allBlogs.filter(blog =>
                blog.title.toLowerCase().includes(query)
            );

            currentPage = 1;
            renderBlogs();
            renderPagination();
        });
    }

    renderBlogs();
    renderPagination();
});