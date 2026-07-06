import Hero from "../components/Hero";
import SearchBar from "../components/SearchBar";
import EventCard from "../components/EventCard";

function Home() {
  return (
    <>
      <Hero />
      <SearchBar />

      <div className="flex justify-center mt-10">
        <EventCard />
      </div>
    </>
  );
}

export default Home;