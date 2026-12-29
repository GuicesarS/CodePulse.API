using CodePulse.API.Controllers;
using CodePulse.API.Models.Dtos.Requests.Auth;
using CodePulse.API.Models.Dtos.Responses;
using CodePulse.API.Repositories.Interfaces;
using FluentAssertions;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Moq;

namespace CodePulse.API.Tests.Controllers;

public class AuthControllerTests
{
    private readonly IdentityUser _user = new() { Email = "writer@test.local" };
    private readonly Mock<UserManager<IdentityUser>> _userManager;
    private readonly Mock<ITokenRepository> _tokens = new();
    private readonly AuthController _controller;

    public AuthControllerTests()
    {
        _userManager = new Mock<UserManager<IdentityUser>>(
            Mock.Of<IUserStore<IdentityUser>>(), null!, null!, null!, null!, null!, null!, null!, null!);
        _userManager.Setup(m => m.FindByEmailAsync(_user.Email!)).ReturnsAsync(_user);
        _userManager.Setup(m => m.CheckPasswordAsync(_user, "right")).ReturnsAsync(true);
        _userManager.Setup(m => m.GetRolesAsync(_user)).ReturnsAsync(["Writer"]);
        _tokens.Setup(t => t.CreateJwtToken(_user, It.IsAny<List<string>>())).Returns("jwt-value");

        _controller = new AuthController(_userManager.Object, _tokens.Object)
        {
            ControllerContext = new ControllerContext { HttpContext = new DefaultHttpContext() }
        };
    }

    [Fact]
    public async Task Login_WithValidCredentials_ReturnsRolesAndSetsHttpOnlyCookie()
    {
        var result = await _controller.Login(new LoginRequestDto { Email = _user.Email!, Password = "right" });

        result.Should().BeOfType<OkObjectResult>()
            .Which.Value.Should().BeOfType<LoginResponseDto>().Which.Roles.Should().Equal("Writer");
        var cookie = _controller.Response.Headers.SetCookie.ToString().ToLowerInvariant();
        cookie.Should().Contain("access_token=jwt-value").And.Contain("httponly").And.Contain("secure");
    }

    [Theory]
    [InlineData("writer@test.local", "wrong")]
    [InlineData("nobody@test.local", "right")]
    public async Task Login_WithInvalidCredentials_IssuesNoToken(string email, string password)
    {
        var result = await _controller.Login(new LoginRequestDto { Email = email, Password = password });

        result.Should().BeAssignableTo<ObjectResult>().Which.Value.Should().BeOfType<ValidationProblemDetails>();
        _controller.Response.Headers.SetCookie.Should().BeEmpty();
        _tokens.Verify(t => t.CreateJwtToken(It.IsAny<IdentityUser>(), It.IsAny<List<string>>()), Times.Never);
    }
}
