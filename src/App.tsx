import EventCard from './EventCard'
import './App.css'

function App() {

  const events = [
    {
      eventName: "--- UNIVERSITY INTRAMURALS ---",
      venue: "UB Gymnasium",
      date: "February 28, 2026",
      organizer: "University President",
      capacity: 150,
      registeredStudents: [ "Joshua Garcia", "Marian Rivera", "Dingdong Dantes" ]
    },
    {
      eventName: "--- TECH SEMINAR ---",
      venue: "FGB Hall",
      date: "April 30, 2026",
      organizer: "Student Affair Students",
      capacity: 100,
      registeredStudents: [ "BingBong Marcos", "Dugong Duterte", "Leni Del Rosario" ]
    },
    {
      eventName: "--- SIT MEETING ---",
      venue: "Centennial Hall",
      date: "March 25, 2026",
      organizer: "SIT Faculty",
      capacity: 90,
      registeredStudents: [ "Caprice Cayetano", "Heath Jornales", "Krystal Mejes" ]
    }
  ];
  
  return (
    <>
      <header className="header">
        <h1>University Event Registration Dashboard</h1>
      </header>

      <section className="container">
        <h2>Event List</h2>

      {events.map((event, index)=>(
        <EventCard
          key={index}
          eventName={event.eventName}
          venue={event.venue}
          date={event.date}
          organizer={event.organizer}
          capacity={event.capacity}
          registeredStudents={event.registeredStudents}
        />
      ))}
      </section>
      
    </>
  );
}

export default App
