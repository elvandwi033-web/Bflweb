export default function BrotherhoodMarket() {
  const products = [
    {
      id: 1,
      name: 'Brother For Life Hoodie',
      price: 1200,
      image:
        'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1200&auto=format&fit=crop',
      colors: ['Black', 'Purple', 'White'],
    },
    {
      id: 2,
      name: 'Brotherhood Oversize Tee',
      price: 850,
      image:
        'https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=1200&auto=format&fit=crop',
      colors: ['Purple', 'Navy'],
    },
    {
      id: 3,
      name: 'BFL Premium Varsity',
      price: 2500,
      image:
        'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=1200&auto=format&fit=crop',
      colors: ['Black', 'Purple'],
    },
    {
      id: 4,
      name: 'Brotherhood Street Pants',
      price: 980,
      image:
        'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200&auto=format&fit=crop',
      colors: ['Black'],
    },
  ]

  return (
    <div className="min-h-screen bg-[#14051f] text-white overflow-hidden font-sans">
      <style>{`
        @keyframes loading {
          0% { width: 0%; }
          100% { width: 100%; }
        }

        @keyframes fade {
          0%,100% { opacity: 0.5; }
          50% { opacity: 1; }
        }

        .loading-bar {
          animation: loading 4s ease-in-out infinite;
        }

        .pulse-text {
          animation: fade 2s ease-in-out infinite;
        }
      `}</style>

      {/* Loading Screen */}
      <section className="relative h-screen flex flex-col items-center justify-center bg-gradient-to-b from-[#38106d] to-[#180126] px-6">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_white_1px,_transparent_1px)] bg-[length:30px_30px]" />

        <div className="text-center z-10 max-w-2xl">
          <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-none">
            BROTHERHOOD
            <br />
            MARKET
          </h1>

          <p className="mt-4 text-2xl text-white/80">
            “the family always family”
          </p>

          <div className="mt-10 relative">
            <h2 className="text-6xl md:text-8xl font-black text-yellow-400 leading-none drop-shadow-[0_10px_20px_rgba(0,0,0,0.4)]">
              BROTHER
              <br />
              FOR LIFE
            </h2>

            <p className="absolute -right-4 top-8 text-yellow-300 font-bold text-lg rotate-[-6deg]">
              EVERYTHING
              <br />
              START FROM
              <br />
              THE BOTTOM.
            </p>
          </div>

          <div className="mt-10 flex justify-center">
            <img
              src="/mnt/data/ChatGPT Image 15 Mei 2026, 20.58.29.png"
              alt="Brotherhood"
              className="w-[420px] max-w-full drop-shadow-2xl"
            />
          </div>

          <div className="mt-10">
            <p className="pulse-text text-2xl font-semibold text-white/90">
              Loading Apps...
            </p>

            <div className="w-full h-5 rounded-full border border-white/50 mt-5 overflow-hidden">
              <div className="loading-bar h-full rounded-full bg-yellow-400" />
            </div>
          </div>
        </div>
      </section>

      {/* Navbar */}
      <header className="sticky top-0 z-50 backdrop-blur-xl border-b border-white/10 bg-black/30">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-black tracking-wide text-yellow-400">
              BROTHERHOOD MARKET
            </h1>
            <p className="text-xs text-white/60">BFL Merchandise Store</p>
          </div>

          <div className="flex items-center gap-4">
            <button className="bg-[#6f2cff] px-5 py-2 rounded-xl font-semibold hover:scale-105 transition-all">
              Deposit BFL Coin
            </button>

            <div className="bg-white/10 px-4 py-2 rounded-xl border border-white/10">
              12,500 BFL
            </div>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 py-12 grid lg:grid-cols-2 gap-10 items-center">
        <div>
          <div className="inline-block bg-yellow-400 text-black font-bold px-4 py-2 rounded-full text-sm">
            Exclusive Launching
          </div>

          <h2 className="mt-6 text-6xl font-black leading-none">
            Brotherhood
            <br />
            Streetwear.
          </h2>

          <p className="mt-6 text-white/70 text-lg leading-relaxed max-w-xl">
            Premium merchandise ecosystem powered by BFL Coin. Buy exclusive
            hoodies, oversized tees, varsity jackets, and custom community
            merch directly from your Brotherhood dashboard.
          </p>

          <div className="mt-8 flex gap-4">
            <button className="bg-[#7c3aed] hover:bg-[#8b5cf6] transition-all px-8 py-4 rounded-2xl font-bold text-lg shadow-2xl">
              Shop Now
            </button>

            <button className="border border-white/20 hover:border-white/40 px-8 py-4 rounded-2xl font-bold text-lg bg-white/5">
              Explore Collections
            </button>
          </div>
        </div>

        <div className="relative">
          <div className="absolute inset-0 bg-purple-500 blur-[120px] opacity-20 rounded-full" />

          <img
            src="https://images.unsplash.com/photo-1523398002811-999ca8dec234?q=80&w=1400&auto=format&fit=crop"
            alt="Fashion"
            className="relative rounded-[40px] border border-white/10 shadow-[0_30px_100px_rgba(0,0,0,0.5)]"
          />
        </div>
      </section>

      {/* Product Grid */}
      <section className="max-w-7xl mx-auto px-6 py-10">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h3 className="text-4xl font-black">Featured Merchandise</h3>
            <p className="text-white/60 mt-2">
              Limited edition Brotherhood collections.
            </p>
          </div>

          <input
            placeholder="Search product..."
            className="bg-white/5 border border-white/10 rounded-2xl px-5 py-3 w-[260px] outline-none focus:border-purple-500"
          />
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white/5 border border-white/10 rounded-[30px] overflow-hidden hover:translate-y-[-5px] transition-all hover:border-purple-400"
            >
              <div className="aspect-square overflow-hidden bg-black/20">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover hover:scale-110 transition-all duration-500"
                />
              </div>

              <div className="p-5">
                <div className="flex items-center justify-between">
                  <span className="text-yellow-400 font-bold text-xl">
                    {product.price} BFL
                  </span>

                  <span className="text-sm text-white/60">4.9 ★</span>
                </div>

                <h4 className="mt-3 text-xl font-bold leading-tight">
                  {product.name}
                </h4>

                <div className="mt-4 flex gap-2 flex-wrap">
                  {product.colors.map((color) => (
                    <span
                      key={color}
                      className="px-3 py-1 rounded-full bg-white/10 text-sm"
                    >
                      {color}
                    </span>
                  ))}
                </div>

                <button className="mt-5 w-full bg-[#7c3aed] hover:bg-[#8b5cf6] transition-all py-3 rounded-2xl font-bold">
                  Buy with BFL Coin
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Deposit Section */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-2 gap-10">
          <div className="bg-gradient-to-br from-[#2a0b46] to-[#170225] border border-white/10 rounded-[35px] p-8 shadow-2xl">
            <h3 className="text-4xl font-black">Deposit BFL Coin</h3>
            <p className="text-white/60 mt-3 leading-relaxed">
              Submit your deposit proof and Discord ID. Admin will verify and
              add BFL Coin balance manually.
            </p>

            <div className="mt-8 space-y-5">
              <input
                placeholder="Discord ID"
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-purple-500"
              />

              <input
                placeholder="Amount"
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-purple-500"
              />

              <div className="border-2 border-dashed border-white/20 rounded-3xl p-10 text-center bg-black/20">
                <p className="text-white/70">
                  Upload screenshot bukti transfer/deposit
                </p>
              </div>

              <button className="w-full bg-yellow-400 text-black font-black py-4 rounded-2xl hover:scale-[1.02] transition-all">
                Submit Deposit Request
              </button>
            </div>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-[35px] p-8">
            <h3 className="text-4xl font-black">Admin Dashboard</h3>
            <p className="text-white/60 mt-3">
              Manage product inventory, approve deposits, customize merchandise,
              and edit collections.
            </p>

            <div className="mt-8 grid gap-5">
              <div className="bg-black/30 rounded-3xl p-5 border border-white/10">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-white/50 text-sm">Pending Deposits</p>
                    <h4 className="text-4xl font-black mt-1">24</h4>
                  </div>

                  <button className="bg-green-500 px-5 py-3 rounded-xl font-bold">
                    Approve
                  </button>
                </div>
              </div>

              <div className="bg-black/30 rounded-3xl p-5 border border-white/10">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-white/50 text-sm">Products Listed</p>
                    <h4 className="text-4xl font-black mt-1">126</h4>
                  </div>

                  <button className="bg-purple-500 px-5 py-3 rounded-xl font-bold">
                    Add Product
                  </button>
                </div>
              </div>

              <div className="bg-black/30 rounded-3xl p-5 border border-white/10">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-white/50 text-sm">Total BFL Volume</p>
                    <h4 className="text-4xl font-black mt-1">92K</h4>
                  </div>

                  <button className="bg-yellow-400 text-black px-5 py-3 rounded-xl font-bold">
                    Analytics
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 mt-10">
        <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col lg:flex-row items-center justify-between gap-5">
          <div>
            <h4 className="text-2xl font-black text-yellow-400">
              BROTHERHOOD MARKET
            </h4>
            <p className="text-white/50 mt-2">
              Powered by Brotherhood Family Ecosystem.
            </p>
          </div>

          <div className="flex gap-4 text-white/60">
            <button>Discord</button>
            <button>Terms</button>
            <button>Privacy</button>
            <button>Support</button>
          </div>
        </div>
      </footer>
    </div>
  )
}
