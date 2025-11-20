// Simule la lib externe (ex: sendgrid)
const sendgrid = {
  async send({ to, subject, text }) {
    console.log('[sendgrid] Email envoyé à', to, 'Sujet:', subject);
    console.log(text);
  },
};

class MailSender {
  /** @abstract
   * @param {string} to
   * @param {string} subject
   * @param {string} text
   * @returns {Promise<void>}
   */
  async sendMail(to, subject, text) {}
}

class SendgridMailSender extends MailSender {
  /** 
   * @param {string} to
   * @param {string} subject
   * @param {string} text
   * @returns {Promise<void>}
   */
  async sendMail(to, subject, text) {
    // Délègue à la lib externe sendgrid
    await sendgrid.send({ to, subject, text });
  }
}

class SmtpMailSender extends MailSender {
  /** 
   * @param {string} to
   * @param {string} subject
   * @param {string} text
   * @returns {Promise<void>}
   */
  async sendMail(to, subject, text) {
    // Simule l'envoi via SMTP
    console.log('[SMTP] Email envoyé à', to, 'Sujet:', subject);
    console.log(text);
  }
}

// Service MÉTIER (version mauvaise : couplage fort)
class EmailService {
  #mailSender;
  /**
   * 
   * @param {MailSender} mailSender 
   */
  constructor(mailSender= MailSender()) {
    this.#mailSender = mailSender;
  }

  async sendWelcomeEmail(user) {
    const subject = 'Bienvenue sur notre plateforme';
    const text = `Bonjour ${user.firstName},

Merci pour votre inscription.

À bientôt !`;
    await this.#mailSender.sendMail(user.email, subject, text);

  }
}

// Petit exemple d’utilisation
const user = { firstName: 'Kenan', email: 'kenan@example.com' };
const emailService = new EmailService(new SmtpMailSender());
emailService.sendWelcomeEmail(user);
