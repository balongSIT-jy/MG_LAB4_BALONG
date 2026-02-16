import StudentListCard from "./StudentList";
type EventProps = {
    eventName: string;
    venue: string;
    date: string;
    organizer: string;
    capacity: number;
    registeredStudents: string[];
};

const EventCard = ({
    eventName,
    venue,
    date,
    organizer,
    capacity,
    registeredStudents,
}: EventProps) => {

    return (
        <>
        <h3><strong> {eventName}</strong></h3>
        <p><strong>Venue: </strong>{venue}</p>
        <p><strong>Date: </strong>{date}</p>
        <p><strong>Organizer: </strong>{organizer}</p>
        <p><strong>Capacity: </strong>{capacity}</p>
        <p><strong>Students: </strong></p>
        
        {registeredStudents.map((registeredStudent, index) => (
            <li key = {index}>{registeredStudent}</li>
            // <StudentListCard students = {students}/>
        ))}
        <hr />
        </>
    )
}

export default EventCard