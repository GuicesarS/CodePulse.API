using CodePulse.API.Controllers;
using CodePulse.API.Models.Domain;
using CodePulse.API.Models.Dtos.BlogPost;
using CodePulse.API.Models.Dtos.Requests;
using CodePulse.API.Repositories.Interfaces;
using FluentAssertions;
using Microsoft.AspNetCore.Mvc;
using Moq;

namespace CodePulse.API.Tests.Controllers;

public class BlogPostControllerTests
{
    private readonly Mock<IBlogPostRepository> _posts = new();
    private readonly Mock<ICategoryRepository> _categories = new();
    private readonly BlogPostController _controller;

    public BlogPostControllerTests() => _controller = new BlogPostController(_posts.Object, _categories.Object);

    [Fact]
    public async Task CreatePost_IgnoresCategoriesThatDoNotExist()
    {
        var existing = AddCategory("Tech");
        _posts.Setup(r => r.CreateAsync(It.IsAny<BlogPost>())).ReturnsAsync((BlogPost p) => p);

        var result = await _controller.CreatePost(new CreateBlogPostRequestDto
        {
            Title = "Hello",
            Categories = [existing.Id, Guid.NewGuid()]
        });

        var dto = result.Should().BeOfType<OkObjectResult>().Which.Value.Should().BeOfType<BlogPostDto>().Subject;
        dto.Title.Should().Be("Hello");
        dto.Categories.Should().ContainSingle().Which.Id.Should().Be(existing.Id);
    }

    [Fact]
    public async Task GetBlogPostByUrlHandle_ReturnsThePost()
    {
        var post = new BlogPost { Title = "Hello", UrlHandle = "hello", Categories = [] };
        _posts.Setup(r => r.GetByUrlHandleAsync("hello")).ReturnsAsync(post);

        var result = await _controller.GetBlogPostByUrlHandle("hello");

        result.Should().BeOfType<OkObjectResult>()
            .Which.Value.Should().BeOfType<BlogPostDto>().Which.Id.Should().Be(post.Id);
    }

    [Fact]
    public async Task GetBlogPostsById_WhenMissing_ReturnsNotFound()
    {
        var result = await _controller.GetBlogPostsById(Guid.NewGuid());

        result.Should().BeOfType<NotFoundResult>();
    }

    [Fact]
    public async Task UpdateBlogPost_ReplacesTheCategories()
    {
        var newCategory = AddCategory("New");
        var post = new BlogPost { Title = "Old", Categories = [new Category { Name = "Old" }] };
        _posts.Setup(r => r.GetByIdAsync(post.Id)).ReturnsAsync(post);
        _posts.Setup(r => r.UpdateAsync(post)).ReturnsAsync(post);

        var result = await _controller.UpdateBlogPost(post.Id, new UpdateBlogPostRequestDto
        {
            Title = "Updated",
            Categories = [newCategory.Id]
        });

        result.Should().BeOfType<OkObjectResult>();
        post.Title.Should().Be("Updated");
        post.Categories.Should().Equal(newCategory);
    }

    [Fact]
    public async Task DeleteBlogPost_WhenMissing_DoesNotCallDelete()
    {
        var result = await _controller.DeleteBlogPost(Guid.NewGuid());

        result.Should().BeOfType<NotFoundResult>();
        _posts.Verify(r => r.DeleteAsync(It.IsAny<Guid>()), Times.Never);
    }

    private Category AddCategory(string name)
    {
        var category = new Category { Name = name };
        _categories.Setup(r => r.GetById(category.Id)).ReturnsAsync(category);
        return category;
    }
}
