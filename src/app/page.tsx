import Image from "next/image";

export default function HomeHero() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-white px-4">
      <div className="flex flex-col items-center text-center max-w-xl">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800">
          Welcome to Contact Manager
        </h1>

        <p className="mt-3 text-base sm:text-lg text-gray-600">
          Manage your contacts easily and efficiently
        </p>

        <div className="mt-6 w-40 h-40 sm:w-56 sm:h-56 md:w-72 md:h-72">
          <Image
            src="/contacts.jpg"
            alt="Contact Manager"
            width={300}
            height={300}
            className="h-full w-full rounded-lg shadow-lg object-cover"
          />
        </div>

        <p className="mt-6 text-base sm:text-lg text-gray-600">
          Start managing your contacts today!
        </p>
      </div>
    </div>
  );
}
