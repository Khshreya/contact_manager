// app/_components/ContactForm.tsx
"use client";


import { ContactType } from "../_types/contact";


type Props = {
action: (formData: FormData) => Promise<void>;
contact?: ContactType;
};


export default function ContactForm({ action, contact }: Props) {
return (
<form action={action} className="space-y-4">
{contact && <input type="hidden" name="id" value={contact.id} />}


<div>
<label className="mb-1 block text-sm font-medium">Name</label>
<input
name="name"
defaultValue={contact?.name}
required
className="w-full rounded-lg border px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
/>
</div>


<div>
<label className="mb-1 block text-sm font-medium">Email</label>
<input
type="email"
name="email"
defaultValue={contact?.email}
required
className="w-full rounded-lg border px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
/>
</div>


<button
type="submit"
className="w-full rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
>
{contact ? "Update Contact" : "Save Contact"}
</button>
</form>
);
}