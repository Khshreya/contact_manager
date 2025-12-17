import ContactForm from "@/app/_components/ContactForm";
import { createContactAction } from "@/app/actions/contact";

const NewContactPage = () => {
  return (
    <div className="min-h-[calc(100vh-80px)] flex items-center justify-center bg-gray-50">
      <div className="w-full max-w-md bg-white rounded-lg shadow-md p-6">
        <h1 className="text-xl font-semibold mb-6 text-center">
          Create New Contact
        </h1>

        <ContactForm action={createContactAction} />
      </div>
    </div>
  );
};

export default NewContactPage;
