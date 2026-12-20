// 5. Pass or Fail Result

// Create a `ResultCard` component that accepts a student's name and marks through props. Display “Pass” if marks are 40 or above; otherwise, display “Fail”. Show results for at least 5 students.


const ResultCard = ({ name, marks }) => {
    return (
        <div className="border p-4 rounded-lg m-2">
            <h2>Student Name: {name}</h2>
            <p>Marks: {marks}</p>

            <h3>
                Result: {marks >= 40 ? "Pass" : "Fail"}
            </h3>
        </div>
    );
};

export default ResultCard;