import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import FAQ from "@/components/FAQ"
export default function ReservePage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="reserve-hero">
          <h1>Reserve</h1>
        </section>
        <section className="reserve-section">
          <div className="section-heading">
            <h2>Your Stay Starts Here</h2>
            <p>
              Whether you’re planning a weekend escape or a longer retreat,
              securing your room is just the beginning.
            </p>
          </div>
          <form className="reserve-form">
            <label>
              First Name
              <input type="text" placeholder="Jane" required />
            </label>
            <label>
              Last Name
              <input type="text" placeholder="Smith" required />
            </label>
            <label>
              Email
              <input type="email" placeholder="jane@email.com" required />
            </label>
            <label>
              Phone
              <input type="tel" placeholder="+91 98765 43210" />
            </label>
            <label className="form-full">
              Room Type
              <select defaultValue="">
                <option value="" disabled>
                  Select a room
                </option>
                <option>Double Deluxe</option>
                <option>Junior Suite</option>
                <option>Family Suite</option>
              </select>
            </label>
            <label>
              Check In
              <input type="date" required />
            </label>
            <label>
              Check Out
              <input type="date" required />
            </label>
            <button className="form-submit form-full" type="submit">
              Submit Request
            </button>
          </form>
        </section>
        <FAQ />
      </main>
      <Footer />
    </>
  )
}