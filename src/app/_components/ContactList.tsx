// app/_components/ContactList.tsx
import Link from "next/link";
import { FiEdit } from "react-icons/fi";
import DeleteButton from "./DeleteButton";
import { ContactType } from "../_types/contact";


const ContactList = ({ contacts }: { contacts: ContactType[] }) => {
return (
<div className="grid gap-4">
{contacts.map((contact) => (
<div
key={contact.id}
className="rounded-xl border bg-white p-4 shadow-sm transition hover:shadow-md"
>
<div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
<div>
<h2 className="text-base font-semibold">
{contact.name}
</h2>
<p className="text-sm text-slate-500">{contact.email}</p>
</div>


<div className="flex items-center gap-3">
<Link
href={`/contact/edit/${contact.id}`}
className="inline-flex items-center gap-1 rounded-md px-3 py-1.5 text-sm text-blue-600 hover:bg-blue-50"
>
<FiEdit /> Edit
</Link>
<DeleteButton contact={contact} />
</div>
</div>
</div>
))}
</div>
);
};


export default ContactList;