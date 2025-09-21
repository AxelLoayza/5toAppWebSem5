const BaseRepository = require("./BaseRepository");

class NotificationRepository extends BaseRepository {
  constructor() {
    super("notifications");
  }
  findByTicketId(ticketId) {
  return this.data.filter(n => n.ticketId === ticketId);
}

}

module.exports = NotificationRepository;