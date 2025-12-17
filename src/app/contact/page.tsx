import ContactList from "../_components/ContactList";
import { getSession } from "../_lib/session";
import { getContacts } from "../api/contact";

const ContactPage = async () => {
  const user = await getSession();

  if (!user) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-4">
        <p className="text-center text-base sm:text-lg text-gray-700">
          Please{" "}
          <a
            href="/login"
            className="text-blue-600 hover:underline font-medium"
          >
            Login
          </a>{" "}
          to view contacts
        </p>
      </div>
    );
  }

  const contacts = await getContacts(user.id);

  if (!contacts || contacts.length === 0) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-4">
        <p className="text-center text-base sm:text-lg text-gray-700">
          Please{" "}
          <a
            href="/contact/new"
            className="text-blue-600 hover:underline font-medium"
          >
            add
          </a>{" "}
          to your contact list
        </p>
      </div>
    );
  }

  return (
    <section className="px-3 sm:px-4 py-4 sm:py-6 lg:py-8">
      <div className="mx-auto w-full max-w-2xl">
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h1 className="text-2xl sm:text-3xl font-semibold text-gray-800">
            Your Contacts
          </h1>

          <a
            href="/contact/new"
            className="inline-flex w-full sm:w-auto justify-center rounded bg-blue-600 px-4 py-2 text-sm sm:text-base font-medium text-white hover:bg-blue-700"
          >
            Add Contact
          </a>
        </div>

        <ContactList contacts={contacts} />
      </div>
    </section>
  );
};

export default ContactPage;
