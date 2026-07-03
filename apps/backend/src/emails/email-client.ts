export type EmailMessage = {
  html: string;
  subject: string;
  text: string;
  to: string;
};

export interface EmailClient {
  send(message: EmailMessage): Promise<void>;
}
