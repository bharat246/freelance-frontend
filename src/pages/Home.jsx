import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Footer from "../components/Footer";

function Home() {
  return (
    <>
      <Navbar />

      <Hero />

      <div className="p-10">

        <h2 className="text-3xl font-bold mb-6">
          Why Choose Us?
        </h2>

        <div className="grid grid-cols-3 gap-6">

          <div className="border p-5 rounded shadow">
            <h3 className="font-bold">
              Verified Freelancers
            </h3>

            <p>
              Hire trusted professionals.
            </p>
          </div>

          <div className="border p-5 rounded shadow">
            <h3 className="font-bold">
              Secure Payments
            </h3>

            <p>
              Stripe Payment Integration.
            </p>
          </div>

          <div className="border p-5 rounded shadow">
            <h3 className="font-bold">
              Reviews
            </h3>

            <p>
              Genuine client feedback.
            </p>
          </div>

        </div>

      </div>

      <Footer />
    </>
  );
}

export default Home;