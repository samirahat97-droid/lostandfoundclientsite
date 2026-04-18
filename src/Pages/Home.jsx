import React from "react";
import { Link } from "react-router";

const Home = () => {
  return (
    <div className="bg-slate-50 text-slate-800">
      <section className="bg-gradient-to-r from-indigo-700 via-purple-700 to-pink-600 text-white">
        <div className="max-w-7xl mx-auto px-6 py-20 lg:py-28 grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <p className="inline-block bg-white/20 backdrop-blur-md px-4 py-2 rounded-full text-sm font-medium mb-5">
              Secure • Simple • Helpful
            </p>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight">
              Lost Something?
              <br />
              Found Something?
            </h1>

            <p className="mt-6 text-lg md:text-xl text-slate-100 max-w-2xl leading-relaxed">
              Welcome to the Lost and Found System — a centralized platform
              where users can report lost items, register found items, and
              search for belongings easily and efficiently.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Link
                to="/add-item"
                className="btn bg-white text-indigo-700 border-none hover:bg-slate-100 shadow-lg"
              >
                Report an Item
              </Link>

              <Link
                to="/all-items"
                className="btn bg-slate-900 text-white border border-white/20 hover:bg-slate-800"
              >
                Browse All Items
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white/10 backdrop-blur-md rounded-3xl p-6 shadow-xl border border-white/10">
              <div className="text-4xl mb-3">📱</div>
              <h3 className="text-xl font-bold mb-2">Lost Devices</h3>
              <p className="text-sm text-slate-100">
                Phones, chargers, earbuds, and more.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-3xl p-6 shadow-xl border border-white/10 mt-8">
              <div className="text-4xl mb-3">🎒</div>
              <h3 className="text-xl font-bold mb-2">Bags & Books</h3>
              <p className="text-sm text-slate-100">
                Backpacks, notebooks, and study materials.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-3xl p-6 shadow-xl border border-white/10 -mt-2">
              <div className="text-4xl mb-3">🪪</div>
              <h3 className="text-xl font-bold mb-2">Cards & Documents</h3>
              <p className="text-sm text-slate-100">
                ID cards, licenses, certificates, and papers.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-3xl p-6 shadow-xl border border-white/10 mt-6">
              <div className="text-4xl mb-3">🔑</div>
              <h3 className="text-xl font-bold mb-2">Keys & Essentials</h3>
              <p className="text-sm text-slate-100">
                Keys, wallets, and daily-use belongings.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-5">
              Why This Platform Matters
            </h2>
            <p className="text-slate-600 text-lg leading-relaxed mb-4">
              Traditional methods of reporting lost items often rely on asking
              around, posting to social media, or hanging notices.
            </p>
            <p className="text-slate-600 text-lg leading-relaxed">
              This system creates one organized platform where users can report,
              search, and manage lost and found items in a simple and efficient
              way.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100">
            <h3 className="text-2xl font-bold mb-6">Quick Actions</h3>

            <div className="grid sm:grid-cols-2 gap-4">
              <Link
                to="/lost-items"
                className="rounded-2xl p-5 bg-red-50 hover:bg-red-100 transition border border-red-100"
              >
                <div className="text-3xl mb-3">🔎</div>
                <h4 className="font-bold text-lg text-red-600">Lost Items</h4>
                <p className="text-slate-600 text-sm mt-2">
                  Search reported lost items.
                </p>
              </Link>

              <Link
                to="/found-items"
                className="rounded-2xl p-5 bg-green-50 hover:bg-green-100 transition border border-green-100"
              >
                <div className="text-3xl mb-3">✅</div>
                <h4 className="font-bold text-lg text-green-600">Found Items</h4>
                <p className="text-slate-600 text-sm mt-2">
                  Browse items that were found.
                </p>
              </Link>

              <Link
                to="/add-item"
                className="rounded-2xl p-5 bg-indigo-50 hover:bg-indigo-100 transition border border-indigo-100"
              >
                <div className="text-3xl mb-3">📝</div>
                <h4 className="font-bold text-lg text-indigo-600">Add Item</h4>
                <p className="text-slate-600 text-sm mt-2">
                  Report a lost or found item.
                </p>
              </Link>

              <Link
                to="/my-items"
                className="rounded-2xl p-5 bg-purple-50 hover:bg-purple-100 transition border border-purple-100"
              >
                <div className="text-3xl mb-3">📂</div>
                <h4 className="font-bold text-lg text-purple-600">My Posts</h4>
                <p className="text-slate-600 text-sm mt-2">
                  Manage your submitted items here.
                </p>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Core Features of the System
            </h2>
            <p className="text-slate-600 text-lg">
              The platform is designed to make lost-and-found reporting simple,
              organized, and more effective for users.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="rounded-3xl bg-slate-50 p-6 shadow-sm border border-slate-100 hover:shadow-lg transition">
              <div className="text-4xl mb-4">👤</div>
              <h3 className="text-xl font-bold mb-3">User Accounts</h3>
              <p className="text-slate-600">
                Secure user access for posting and managing items.
              </p>
            </div>

            <div className="rounded-3xl bg-slate-50 p-6 shadow-sm border border-slate-100 hover:shadow-lg transition">
              <div className="text-4xl mb-4">📍</div>
              <h3 className="text-xl font-bold mb-3">Lost Item Reporting</h3>
              <p className="text-slate-600">
                Report item description, date, and location clearly.
              </p>
            </div>

            <div className="rounded-3xl bg-slate-50 p-6 shadow-sm border border-slate-100 hover:shadow-lg transition">
              <div className="text-4xl mb-4">📦</div>
              <h3 className="text-xl font-bold mb-3">Found Item Reporting</h3>
              <p className="text-slate-600">
                Register found items so owners can identify them.
              </p>
            </div>

            <div className="rounded-3xl bg-slate-50 p-6 shadow-sm border border-slate-100 hover:shadow-lg transition">
              <div className="text-4xl mb-4">🔍</div>
              <h3 className="text-xl font-bold mb-3">Search & Filter</h3>
              <p className="text-slate-600">
                Easily discover posts using organized browsing tools.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-slate-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              How the System Works
            </h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto">
              A simple process designed to improve the chances of returning lost
              belongings to their rightful owners.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-3xl p-8 shadow-md text-center">
              <div className="w-16 h-16 mx-auto rounded-full bg-indigo-600 text-white flex items-center justify-center text-2xl font-bold mb-5">
                1
              </div>
              <h3 className="text-xl font-bold mb-3">Sign In</h3>
              <p className="text-slate-600">
                Access the platform with your user account and start using the
                system.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-md text-center">
              <div className="w-16 h-16 mx-auto rounded-full bg-pink-600 text-white flex items-center justify-center text-2xl font-bold mb-5">
                2
              </div>
              <h3 className="text-xl font-bold mb-3">Post the Item</h3>
              <p className="text-slate-600">
                Report a lost item or register a found item with important
                details.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-md text-center">
              <div className="w-16 h-16 mx-auto rounded-full bg-green-600 text-white flex items-center justify-center text-2xl font-bold mb-5">
                3
              </div>
              <h3 className="text-xl font-bold mb-3">Search & Recover</h3>
              <p className="text-slate-600">
                Browse available reports and increase the chance of successful
                recovery.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="rounded-3xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white p-8 shadow-lg">
              <h3 className="text-4xl font-extrabold mb-2">24/7</h3>
              <p className="text-slate-100">Accessible reporting system</p>
            </div>

            <div className="rounded-3xl bg-gradient-to-r from-pink-500 to-rose-500 text-white p-8 shadow-lg">
              <h3 className="text-4xl font-extrabold mb-2">Easy</h3>
              <p className="text-slate-100">Simple and user-friendly interface</p>
            </div>

            <div className="rounded-3xl bg-gradient-to-r from-emerald-500 to-green-600 text-white p-8 shadow-lg">
              <h3 className="text-4xl font-extrabold mb-2">Fast</h3>
              <p className="text-slate-100">Quick search and discovery options</p>
            </div>

            <div className="rounded-3xl bg-gradient-to-r from-amber-500 to-orange-500 text-white p-8 shadow-lg">
              <h3 className="text-4xl font-extrabold mb-2">Better</h3>
              <p className="text-slate-100">Improved recovery chances</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-900 text-white py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-5xl font-extrabold mb-5">
            Help Someone Recover What Matters
          </h2>
          <p className="text-slate-300 text-lg md:text-xl mb-8 leading-relaxed">
            Start using the Lost and Found System today to report lost items,
            post found belongings, and make recovery easier for everyone.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              to="/add-item"
              className="btn bg-indigo-600 text-white border-none hover:bg-indigo-700"
            >
              Add an Item
            </Link>
            <Link
              to="/found-items"
              className="btn bg-white text-slate-900 border-none hover:bg-slate-100"
            >
              Explore Found Items
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;