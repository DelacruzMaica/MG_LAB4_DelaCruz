import StudentList from "./StudentList";

type EventProps = {
    eventName: string;
    venue: string;
    date: string;
    organizer: string;
    capacity: number;
    registeredStudents: string[];
}

function EventCard({
    eventName,
    venue,
    date,
    organizer,
    capacity,
    registeredStudents
}: EventProps) {

    return(
        <>
            <section>
                <h3>{eventName}</h3>

                <p>Venue: {venue}</p>
                <p>Date: {date}</p>
                <p>Organizer: {organizer}</p>
                <p>Capacity: {capacity}</p>

                <h4>Registered Students: ({registeredStudents.length}) </h4>

                <StudentList students = {registeredStudents}/>

            </section>
        
        
        </>
    )
}

export default EventCard;