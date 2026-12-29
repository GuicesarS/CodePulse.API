using CodePulse.API.Controllers;
using CodePulse.API.Models.Domain;
using CodePulse.API.Models.Dtos.Category;
using CodePulse.API.Models.Dtos.Requests;
using CodePulse.API.Repositories.Interfaces;
using FluentAssertions;
using Microsoft.AspNetCore.Mvc;
using Moq;

namespace CodePulse.API.Tests.Controllers;

public class CategoriesControllerTests
{
    private readonly Mock<ICategoryRepository> _repository = new();
    private readonly CategoriesController _controller;

    public CategoriesControllerTests() => _controller = new CategoriesController(_repository.Object);

    [Fact]
    public async Task CreateCategory_SavesAndReturnsTheCategory()
    {
        var result = await _controller.CreateCategory(new CreateCategoryRequestDto { Name = "Tech", UrlHandle = "tech" });

        var dto = result.Should().BeOfType<OkObjectResult>().Which.Value.Should().BeOfType<CategoryDto>().Subject;
        dto.Name.Should().Be("Tech");
        _repository.Verify(r => r.CreateAsync(It.Is<Category>(c => c.Id == dto.Id && c.UrlHandle == "tech")), Times.Once);
    }

    [Fact]
    public async Task GetCategoryById_WhenMissing_ReturnsNotFound()
    {
        var result = await _controller.GetCategoryById(Guid.NewGuid());

        result.Should().BeOfType<NotFoundResult>();
    }

    [Fact]
    public async Task UpdateCategory_UsesTheIdFromTheRoute()
    {
        var id = Guid.NewGuid();
        _repository.Setup(r => r.UpdateAsync(It.IsAny<Category>())).ReturnsAsync((Category c) => c);

        var result = await _controller.UpdateCategory(id, new UpdateCategoryRequestDto { Name = "New", UrlHandle = "new" });

        result.Should().BeOfType<OkObjectResult>()
            .Which.Value.Should().BeEquivalentTo(new CategoryDto { Id = id, Name = "New", UrlHandle = "new" });
    }

    [Fact]
    public async Task DeleteCategory_WhenMissing_ReturnsNotFound()
    {
        var result = await _controller.DeleteCategory(Guid.NewGuid());

        result.Should().BeOfType<NotFoundResult>();
    }
}
