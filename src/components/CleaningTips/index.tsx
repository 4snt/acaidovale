import './CleaningTips.css';
import { RequestEstimateButton } from '../estimatebutton';

// Dados das categorias de limpeza incorporados diretamente no componente
const cleaningCategories = [
  {
    title: "General Household",
    description: "Staying on top of cleaning tasks while juggling a busy schedule can be challenging. We can help you streamline your routine for a more efficient and effective cleaning plan."
  },
  {
    title: "Living Rooms",
    description: "We spend a lot of time in our living rooms, so they can easily become cluttered and dirty. Our experts are here to help with tips on how to clean a living room effectively."
  },
  {
    title: "Spring Cleaning",
    description: "Spring is a time of renewal, and a spotless house sets the stage for a beautiful summer. Learn our expert tips on how to spring clean your house efficiently."
  },
  {
    title: "Laundry Rooms",
    description: "Your laundry room is the cleaning headquarters, so it's no surprise that it starts to get filthy over time. Learn more about laundry room cleaning and get great tips from our cleaning experts."
  },
  {
    title: "Bathrooms",
    description: "The bathroom is one of the most-used rooms in the house. Because of this, it's also one of the hardest to keep clean. We are here to help you keep your bathroom clean and reduce germs."
  },
  {
    title: "Kids' Rooms",
    description: "Kids cleaning—it's not a sight all parents see every day. That's why some simply ask us to clean their children's rooms, whether on a regular schedule or on an as-needed basis."
  },
  {
    title: "Holiday Cleaning",
    description: "With the holiday season approaching, it's time to prepare your home for dinner parties, overnight guests, and all the activities that bring people together during this time of year."
  },
  {
    title: "Schedules & Checklists",
    description: "Checklists make life easier, and crossing-off items on a checklist makes your accomplishments feel even more momentous. Explore our checklists for a professional approach to housekeeping."
  },
  {
    title: "Kitchens",
    description: "Keeping a kitchen clean and organized is difficult, but a few tricks from the cleaning pros make the challenge easier. Learn our kitchen cleaning routine that is thorough and efficient."
  }
];

// Componente Card integrado no mesmo arquivo
const CleaningCard = ({ title, description }: { title: string; description: string }) => {
  return (
    <div className="cleaning-card">
      <div className="card-header">
        <h3 className="card-title">{title}</h3>
      </div>
      <div className="card-content">
        <p className="card-description">{description}</p>
      </div>
    </div>
  );
};

// Componente principal de dicas de limpeza
const CleaningTips: React.FC = () => {
  return (
    <div className="cleaning-tips-container">
      <main className="cleaning-tips-main">
        <section className="intro-section">
          <h1 className="main-title">
            Home Cleaning Tips
          </h1>
          <div className="title-underline"></div>
          
          <div className="text-section">
            <h3 className="section-title">
              Expert Cleaning Tips from Home Cleaning Professionals
            </h3>
            <p className="section-text">
              With decades of experience in residential cleaning, our home cleaning professionals have pretty much seen it all. 
              No stain is too stubborn, no streak too enduring. Our cleaners not only have modern cleaning tools and equipment, they 
              have the knowledge and experience needed to conquer even the messiest of messes. Rather than keep all of that knowledge to 
              ourselves, we're sharing our tips here to help homeowners keep their homes clean and tidy.
            </p>
          </div>

          <div className="text-section">
            <h3 className="section-title">
              How to Clean a House Professionally
            </h3>
            <p className="section-text">
              We know how good it feels to come home to a clean house. We want you to experience that feeling every day. 
              We've organized our home cleaning tips by room (because we're really into organizing things). 
            </p>
            <p className="section-text">
              To keep your house sparkling, follow these three simple steps:
            </p>
            <ul className="cleaning-list">
              <li className="cleaning-list-item">
                <strong>Use quality cleaning supplies.</strong> First, make sure you have the appropriate cleaning supplies. Using the correct tools can 
                really make a difference in your cleaning process.
              </li>
              <li className="cleaning-list-item">
                <strong>Clean often.</strong> Be sure to clean frequently, even if it is a quick clean. By cleaning more frequently, 
                you will avoid having to scrub dirt and grime that can build up over time.
              </li>
              <li className="cleaning-list-item">
                <strong>Hire a professional.</strong> If you find yourself running out of time to get everything as clean as you want it, 
                hire a professional cleaning service to get the job done.
              </li>
            </ul>
          </div>
        </section>

        <section className="categories-section">
          <h2 className="section-title">Cleaning Tips by Room</h2>
          
          <div className="card-grid">
            {cleaningCategories.map((category, index) => (
              <CleaningCard 
                key={index}
                title={category.title}
                description={category.description}
              />
            ))}
          </div>
        </section>

        <section className="cta-section">
          <h2 className="cta-title">
            Service You Can Trust!
          </h2>
          <p className="cta-text">
            Let us know how we can help you today.
          </p>
          <div className="cta-button-container">
            <RequestEstimateButton />
          </div>
        </section>
      </main>
    </div>
  );
};

export default CleaningTips;