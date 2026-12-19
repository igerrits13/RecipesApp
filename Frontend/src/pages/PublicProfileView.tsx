import SecondaryNavBar from "../components/SecondaryNavBar";
import PublicProfileViewContainer from "../components/PublicProfile/PublicProfileViewContainer";
import Footer from "../components/Footer";

export default function PublicProfileView() {
  return (
    <div className="flex flex-col text-base px-4 pt-6 sm:px-6 sm:pt-8 lg:px-8 lg:pt-12 mx-auto gap-4 min-h-screen">
      <SecondaryNavBar />
      <PublicProfileViewContainer />
      <Footer />
    </div>
  );
}
