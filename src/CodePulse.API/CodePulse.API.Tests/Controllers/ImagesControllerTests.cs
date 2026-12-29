using CodePulse.API.Controllers;
using CodePulse.API.Models.Domain;
using CodePulse.API.Models.Dtos.Requests;
using CodePulse.API.Repositories.Interfaces;
using FluentAssertions;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Moq;

namespace CodePulse.API.Tests.Controllers;

public class ImagesControllerTests
{
    private readonly Mock<IBlogImageRepository> _repository = new();
    private readonly ImagesController _controller;

    public ImagesControllerTests()
    {
        _repository.Setup(r => r.Upload(It.IsAny<IFormFile>(), It.IsAny<BlogImage>()))
            .ReturnsAsync((IFormFile _, BlogImage image) => image);
        _controller = new ImagesController(_repository.Object);
    }

    [Fact]
    public async Task UploadImage_WithValidFile_SavesIt()
    {
        var result = await UploadAsync("my photo_1", "photo.PNG");

        result.Should().BeOfType<OkObjectResult>();
        _repository.Verify(r => r.Upload(
            It.IsAny<IFormFile>(),
            It.Is<BlogImage>(i => i.FileName == "my photo_1" && i.FileExtension == ".png")), Times.Once);
    }

    [Theory]
    [InlineData("../../wwwroot/logo", "photo.png")]
    [InlineData("..\\..\\logo", "photo.png")]
    [InlineData("C:\\temp\\logo", "photo.png")]
    [InlineData("photo", "script.exe")]
    public async Task UploadImage_WithUnsafeNameOrExtension_IsRejected(string fileName, string uploadedFile)
    {
        var result = await UploadAsync(fileName, uploadedFile);

        result.Should().BeOfType<BadRequestObjectResult>();
        _repository.Verify(r => r.Upload(It.IsAny<IFormFile>(), It.IsAny<BlogImage>()), Times.Never);
    }

    private Task<IActionResult> UploadAsync(string fileName, string uploadedFile) =>
        _controller.UploadImage(new UploadImageRequest
        {
            File = new FormFile(new MemoryStream([1]), 0, 1, "file", uploadedFile),
            FileName = fileName,
            Title = "Title"
        });
}
