import connectDB from "@/lib/mongodb";
import Product from "@/models/Product";
import ProductCard from "@/components/ProductCard";

export default async function Home() {
  await connectDB();
  
  // Fetch products and convert to plain JSON to prevent hydration errors
  const rawProducts = await Product.find({}).lean();
  const products = JSON.parse(JSON.stringify(rawProducts));

  return (
    <div className="py-8">
      {/* Hero Banner */}
      <div className="bg-slate-900 rounded-2xl p-8 mb-10 text-white bg-gradient-to-r from-slate-900 to-blue-900">
        <h1 className="text-3xl font-bold mb-2">New Year Deals are Here! 🎊</h1>
        <p className="text-blue-300">Grab your favorites with up to 50% off.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {products.map((item: any) => (
          <ProductCard key={item._id} item={item} />
        ))}
      </div>
    </div>
  );
}
