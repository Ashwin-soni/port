import MailchimpSubscribe from "react-mailchimp-subscribe";
import { Newsletter } from "./Newsletter";

export const MailchimpForm = () => {
  const url = import.meta.env.VITE_MAILCHIMP_URL;
  const u = import.meta.env.VITE_MAILCHIMP_U;
  const id = import.meta.env.VITE_MAILCHIMP_ID;

  const postUrl = url && u && id ? `${url}?u=${u}&id=${id}` : null;

  if (!postUrl) {
    return (
      <Newsletter
        status={"error"}
        message={"Mailchimp is not configured. Set VITE_MAILCHIMP_URL, VITE_MAILCHIMP_U, VITE_MAILCHIMP_ID in .env.local."}
        onValidated={() => {}}
      />
    );
  }

  return (
    <MailchimpSubscribe
      url={postUrl}
      render={({ subscribe, status, message }) => (
        <Newsletter
          status={status}
          message={message}
          onValidated={(formData) => subscribe(formData)}
        />
      )}
    />
  );
};
