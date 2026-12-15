namespace SportStore.Domain.Operations;

public sealed class SupportMessageReply
{
    public Guid Id { get; private set; } = Guid.NewGuid();
    public Guid SupportMessageId { get; private set; }
    public string Sender { get; private set; } = "Admin";
    public string Message { get; private set; } = string.Empty;
    public DateTimeOffset CreatedAt { get; private set; } = DateTimeOffset.UtcNow;

    private SupportMessageReply() { }

    public SupportMessageReply(Guid supportMessageId, string sender, string message)
    {
        SupportMessageId = supportMessageId;
        Sender = sender;
        Message = message.Trim();
    }
}
