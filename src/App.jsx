import Heading from "./components/Heading.jsx";
import List from "./components/List.jsx";
import Cards from "./components/Cards.jsx";

function App() {
  const coursesArray = [
    "Web Intro",
    "Web Advanced",
    "Business Intelligence",
    "Data Analytics",
    "Quality Assurance",
  ];
  const cardsArray = [
    {
      title: "Crowd Street",
      description: "Very busy street filled with people.",
      image:
        "https://images.unsplash.com/photo-1506755594592-349d12a7c52a?auto=format&fit=crop&w=600&q=60",
    },
    {
      title: "City Lights",
      description: "Downtown skyline shining at night.",
      image:
        "https://images.unsplash.com/photo-1513061379709-ef0cd1695189?auto=format&fit=crop&w=600&q=60",
    },
    {
      title: "Forest Path",
      description: "A soft trail through the green woods.",
      image:
        "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=600&q=60",
    },
  ];
  return (
    <div class="bg-light py-4">
      <div class="container">
        <Heading />
        <List courses={coursesArray} />
        <Cards />
        // Bonus: Add a form components here to add new cards
      </div>
    </div>
  );
}

export default App;
