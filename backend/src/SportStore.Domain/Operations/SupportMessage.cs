namespace SportStore.Domain.Operations;

public sealed class SupportMessage
{
    public Guid Id { get; private set; } = Guid.NewGuid();
    public string Name { get; private set; } = string.Empty;
    public string Email { get; private set; } = string.Empty;
    public string? Phone { get; private set; }
    public string? OrderNumber { get; private set; }
    public string Subject { get; private set; } = string.Empty;
    public string Message { get; private set; } = string.Empty;
    public string Status { get; private set; } = "New";
    public string? IpAddress { get; private set; }
    public DateTimeOffset CreatedAt { get; private set; } = DateTimeOffset.UtcNow;
    public DateTimeOffset UpdatedAt { get; private set; } = DateTimeOffset.UtcNow;

    private SupportMessage() { }

    public SupportMessage(string name, string email, string? phone, string? orderNumber, string subject, string message, string? ipAddress)
    {
        Name = name.Trim();
        Email = email.Trim();
        Phone = string.IsNullOrWhiteSpace(phone) ? null : phone.Trim();
        OrderNumber = string.IsNullOrWhiteSpace(orderNumber) ? null : orderNumber.Trim();
        Subject = subject.Trim();
        Message = message.Trim();
        IpAddress = ipAddress;
    }

    public void UpdateStatus(string status)
    {
        Status = status;
        UpdatedAt = DateTimeOffset.UtcNow;
    }
}
