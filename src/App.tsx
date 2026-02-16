import EventCard from './EventCard'

import './App.css'

const App = () => {
  const events = [
    {
      eventName: "Tech Symposium",
      venue: "UB Gymnasium",
      date: "February 20, 2026",
      organizer: "Jyra Lhe Balong",
      capacity: 200,
      registeredStudents: ["Ivy Ablao", "Anjille Uligan", "Trixie Buli-e"]
    },
    {
      eventName: "Leadership Seminar",
      venue: "FGB Hall",
      date: "April 2, 2026",
      organizer: "Jane Rose Romero",
      capacity: 100,
      registeredStudents: ["Picasso", "Michael", "Jarelle"]
    },
    {
      eventName: "Sports Fest",
      venue: "UB Gymnasium",
      date: "March 10, 2026",
      organizer: "Ryza Francisco",
      capacity: 200,
      registeredStudents: ["Desiree", "Kathleen", "Karylle"]
    }
  ]
 
  return (
    <>
      <h1>University Event Registration Dashboard</h1>

     
        <h2>Event Lists</h2>

        <table border="1" width="100%">
          <tr>
            <td>
              {events.map((event, index) => (
                <EventCard
                key = {index}
                eventName={event.eventName}
                venue={event.venue}
                date={event.date}
                organizer={event.organizer}
                capacity={event.capacity}
                registeredStudents={event.registeredStudents}
                />
              ))}
            </td>
          </tr>
        </table>
     
    </>
  )
}

export default App
