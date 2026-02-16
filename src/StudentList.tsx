
type StudentListProps = {
    students: string[];
}

const StudentListCard = ({
    students,
}: StudentListProps) => {

    return (
        <>
       
            {students.map((student, index) => (
                <li key= {index}>{student}</li>
            ))}
     
        </>
    )
}

export default StudentListCard 