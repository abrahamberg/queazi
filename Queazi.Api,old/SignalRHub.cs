using Microsoft.AspNetCore.SignalR;

public class SignalRHub : Hub
{
    public async Task NewMessage(string user, string message)
    {
        await Clients.All.SendAsync("messageReceived", user, message);
    }
}