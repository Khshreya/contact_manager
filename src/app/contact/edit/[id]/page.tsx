import ContactForm from "@/app/_components/ContactForm";
import { updateContactAction } from "@/app/actions/contact";
import { getContactsById } from "@/app/api/contact";

type EditContactPageProps = {
  params: Promise<{
    id: string;
  }>;
};

const EditContactPage = async ({ params }: EditContactPageProps) => {
  const { id } = await params;          //  unwrap Promise
  const contact = await getContactsById(id);

  if (!contact) {
    return (
      <div className="min-h-[calc(100vh-80px)] flex items-center justify-center">
        <p className="text-red-600 text-lg">Contact not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-80px)] flex items-center justify-center bg-gray-50">
      <div className="w-full max-w-md bg-white rounded-lg shadow-md p-6">
        <h1 className="text-xl font-semibold mb-6 text-center">
          Edit Contact
        </h1>

        <ContactForm action={updateContactAction} contact={contact} />
      </div>
    </div>
  );
};

export default EditContactPage;
