import Image from "next/image";

export default function Home() {
  return (
    <div className="p-6">

      <h1 className="text-3xl font-bold text-center mb-6">
        Our Menu ☕
      </h1>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">

        {/* Coffee 1 */}
        <div className="bg-white p-4 rounded shadow text-center">
          <Image
            src="/coffee1.jpg"
            alt="Coffee 1"
            width={300}
            height={200}
            className="mx-auto rounded"
          />
          <h2 className="mt-2 font-semibold">Cappuccino</h2>
        </div>

        {/* Coffee 2 */}
        <div className="bg-white p-4 rounded shadow text-center">
          <Image
            src="/coffee2.jpg"
            alt="Coffee 2"
            width={300}
            height={200}
            className="mx-auto rounded"
          />
          <h2 className="mt-2 font-semibold">Latte</h2>
        </div>

        {/* Coffee 3 */}
        <div className="bg-white p-4 rounded shadow text-center">
          <Image
            src="/coffee3.jpg"
            alt="Coffee 3"
            width={300}
            height={200}
            className="mx-auto rounded"
          />
          <h2 className="mt-2 font-semibold">Espresso</h2>
        </div>

      </div>

    </div>
  );
}