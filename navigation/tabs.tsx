import HomeScreen from "@/app/home-screen";

const HomeTabs = () => {
  // Return the Home screen directly — the app's root already provides
  // the bottom tab navigator. This avoids rendering a nested tab bar.
  return <HomeScreen />;
};

export default HomeTabs;
