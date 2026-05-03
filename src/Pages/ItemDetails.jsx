import React, { useContext, useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import Swal from "sweetalert2";
import { toast } from "react-toastify";
import { FaEnvelope, FaFacebook, FaWhatsapp } from "react-icons/fa";
import { AuthContext } from "../Authprovider/Authprovider";

const ItemDetails = () => {
  const { id } = useParams();
  const { user } = useContext(AuthContext);

  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [claimMessage, setClaimMessage] = useState("");
  const [claimProof, setClaimProof] = useState("");

  

  useEffect(() => {
    fetch(`http://localhost:8000/items/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setItem(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error loading item:", error);
        setLoading(false);
      });
  }, [id]);

  const getStatusBadge = (status) => {
    if (status === "returned") return "bg-green-100 text-green-700";
    if (status === "in-progress") return "bg-yellow-100 text-yellow-700";
    return "bg-red-100 text-red-700";
  };

  const handleClaimRequest = (e) => {
    e.preventDefault();

    if (!user?.email) {
      toast.error("Please login first to submit a claim request.");
      return;
    }

    const claimData = {
      itemId: item._id,
      itemTitle: item.title,
      itemType: item.type,
      ownerEmail: item.userEmail,
      ownerName: item.userName || "Unknown",
      claimantName: user?.displayName || "Unknown User",
      claimantEmail: user?.email,
      claimantPhoto: user?.photoURL || "",
      message: claimMessage,
      proof: claimProof,
    };

    fetch("http://localhost:8000/claims", {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(claimData),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.insertedId) {
          Swal.fire({
            title: "Request Sent!",
            text: "Your claim request has been submitted successfully.",
            icon: "success",
          });

          setClaimMessage("");
          setClaimProof("");
          document.getElementById("claim_modal").close();
        }
      })
      .catch((error) => {
        toast.error(error.message);
      });
  };

  const getWhatsappLink = () => {
    const phone = item?.contactInfo?.replace(/\D/g, "");

    if (!phone) return "#";

    return `https://wa.me/${phone}?text=Hello, I am contacting you about your Lost & Found post: ${item?.title}`;
  };

  const getEmailLink = () => {
    return `mailto:${item?.userEmail}?subject=Regarding Lost and Found Item: ${item?.title}&body=Hello ${item?.userName},%0D%0A%0D%0AI am contacting you about your posted item: ${item?.title}.%0D%0A%0D%0AThank you.`;
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    );
  }

  if (!item) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6 bg-slate-100">
        <div className="bg-white shadow rounded-2xl p-8 text-center">
          <h2 className="text-2xl font-bold text-red-500">Item not found</h2>
          <Link to="/all-items" className="btn mt-5 bg-indigo-600 text-white">
            Back to Items
          </Link>
        </div>
      </div>
    );
  }

  const isOwnPost = user?.email === item.userEmail;

  return (
    <div className="min-h-screen bg-slate-100 py-12 px-6">
      <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden">
        <div className="grid lg:grid-cols-2">
          <div className="bg-slate-200 h-[420px]">
            <img
              src={
                item.image ||
                "https://i.ibb.co.com/2gkRqQJ/no-image-placeholder.png"
              }
              alt={item.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="p-8">
            <div className="flex gap-3 mb-5">
              <span
                className={`px-4 py-1 rounded-full text-sm font-bold ${
                  item.type === "lost"
                    ? "bg-red-100 text-red-600"
                    : "bg-green-100 text-green-600"
                }`}
              >
                {item.type}
              </span>

              <span
                className={`px-4 py-1 rounded-full text-sm font-bold ${getStatusBadge(
                  item.status
                )}`}
              >
                {item.status || "open"}
              </span>
            </div>

            <h1 className="text-4xl font-extrabold text-slate-800 mb-4">
              {item.title}
            </h1>

            <p className="text-slate-600 mb-6 leading-relaxed">
              {item.description}
            </p>

            <div className="space-y-3 text-slate-700">
              <p>
                <span className="font-bold">Category:</span> {item.category}
              </p>
              <p>
                <span className="font-bold">Location:</span> {item.location}
              </p>
              <p>
                <span className="font-bold">Date:</span> {item.date}
              </p>
              <p>
                <span className="font-bold">Contact:</span> {item.contactInfo}
              </p>
              <p>
                <span className="font-bold">Posted By:</span>{" "}
                {item.userName || "Unknown"}
              </p>
              <p>
                <span className="font-bold">Email:</span> {item.userEmail}
              </p>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Link
                to="/all-items"
                className="btn bg-slate-800 text-white border-none hover:bg-slate-900"
              >
                Back to Items
              </Link>

              <button
                onClick={() =>
                  document.getElementById("contact_modal").showModal()
                }
                className="btn bg-indigo-600 text-white border-none hover:bg-indigo-700"
              >
                Contact Owner/Finder
              </button>

              {!isOwnPost && (
                <button
                  onClick={() =>
                    document.getElementById("claim_modal").showModal()
                  }
                  className="btn bg-green-600 text-white border-none hover:bg-green-700"
                >
                  Request to Claim
                </button>
              )}
            </div>

            {isOwnPost && (
              <p className="mt-5 text-sm text-slate-500">
                This is your own post, so claim request is hidden.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Contact Modal */}
      <dialog id="contact_modal" className="modal">
        <div className="modal-box max-w-5xl p-0 overflow-hidden rounded-3xl">
          <div className="grid lg:grid-cols-2">
            <div className="bg-slate-200 h-80 lg:h-full">
              <img
                src={
                  item.image ||
                  "https://i.ibb.co.com/2gkRqQJ/no-image-placeholder.png"
                }
                alt={item.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-8">
              <div className="flex gap-3 mb-4">
                <span
                  className={`px-4 py-1 rounded-full text-sm font-bold ${
                    item.type === "lost"
                      ? "bg-red-100 text-red-600"
                      : "bg-green-100 text-green-600"
                  }`}
                >
                  {item.type}
                </span>

                <span
                  className={`px-4 py-1 rounded-full text-sm font-bold ${getStatusBadge(
                    item.status
                  )}`}
                >
                  {item.status || "open"}
                </span>
              </div>

              <h3 className="text-3xl font-extrabold text-slate-800 mb-4">
                Contact Information
              </h3>

              <p className="text-slate-600 mb-6">
                Use the information below to contact the owner or finder about
                this item.
              </p>

              <div className="bg-slate-50 rounded-2xl p-5 space-y-3 text-slate-700">
                <p>
                  <span className="font-bold">Item:</span> {item.title}
                </p>
                <p>
                  <span className="font-bold">Category:</span> {item.category}
                </p>
                <p>
                  <span className="font-bold">Location:</span> {item.location}
                </p>
                <p>
                  <span className="font-bold">Date:</span> {item.date}
                </p>
                <p>
                  <span className="font-bold">Posted By:</span>{" "}
                  {item.userName || "Unknown"}
                </p>
                <p>
                  <span className="font-bold">Email:</span> {item.userEmail}
                </p>
                <p>
                  <span className="font-bold">Phone/Contact:</span>{" "}
                  {item.contactInfo || "Not provided"}
                </p>
              </div>

              <div className="mt-6">
                <h4 className="font-bold text-slate-800 mb-3">
                  Contact through
                </h4>

                <div className="grid sm:grid-cols-3 gap-3">
                  <a
                    href={getWhatsappLink()}
                    target="_blank"
                    rel="noreferrer"
                    className="btn bg-green-600 text-white border-none hover:bg-green-700"
                  >
                    <FaWhatsapp className="text-xl" />
                    WhatsApp
                  </a>

                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noreferrer"
                    className="btn bg-blue-600 text-white border-none hover:bg-blue-700"
                  >
                    <FaFacebook className="text-xl" />
                    Facebook
                  </a>

                  <a
                    href={getEmailLink()}
                    className="btn bg-red-500 text-white border-none hover:bg-red-600"
                  >
                    <FaEnvelope className="text-xl" />
                    Email
                  </a>
                </div>
              </div>

              <div className="modal-action">
                <button
                  onClick={() =>
                    document.getElementById("contact_modal").close()
                  }
                  className="btn bg-slate-800 text-white border-none"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>

        <form method="dialog" className="modal-backdrop">
          <button>close</button>
        </form>
      </dialog>

      {/* Claim Modal */}
      <dialog id="claim_modal" className="modal">
        <div className="modal-box max-w-2xl">
          <h3 className="font-bold text-2xl text-slate-800 mb-2">
            Request to Claim Item
          </h3>

          <p className="text-slate-600 mb-6">
            Explain why you believe this item belongs to you. The poster can use
            this information to verify your claim.
          </p>

          <form onSubmit={handleClaimRequest} className="space-y-5">
            <div>
              <label className="label font-semibold">Item</label>
              <input
                type="text"
                value={item.title}
                className="input input-bordered w-full bg-slate-100"
                readOnly
              />
            </div>

            <div>
              <label className="label font-semibold">Your Email</label>
              <input
                type="email"
                value={user?.email || ""}
                className="input input-bordered w-full bg-slate-100"
                readOnly
              />
            </div>

            <div>
              <label className="label font-semibold">Claim Message</label>
              <textarea
                value={claimMessage}
                onChange={(e) => setClaimMessage(e.target.value)}
                className="textarea textarea-bordered w-full"
                rows="4"
                placeholder="Example: This is my wallet. It has my university ID inside..."
                required
              ></textarea>
            </div>

            <div>
              <label className="label font-semibold">
                Proof / Identification Details
              </label>
              <textarea
                value={claimProof}
                onChange={(e) => setClaimProof(e.target.value)}
                className="textarea textarea-bordered w-full"
                rows="3"
                placeholder="Example: Color, brand, unique marks, documents inside, etc."
                required
              ></textarea>
            </div>

            <div className="modal-action">
              <button
                type="button"
                onClick={() =>
                  document.getElementById("claim_modal").close()
                }
                className="btn bg-slate-700 text-white border-none"
              >
                Cancel
              </button>

              <button className="btn bg-green-600 text-white border-none hover:bg-green-700">
                Submit Claim
              </button>
            </div>
          </form>
        </div>

        <form method="dialog" className="modal-backdrop">
          <button>close</button>
        </form>
      </dialog>
    </div>
  );
};

export default ItemDetails;