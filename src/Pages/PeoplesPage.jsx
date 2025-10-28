import { useEffect, useState } from "react";
import { Container } from "react-bootstrap";
import PeoplesService from "../Services/PeoplesService";
import PeopleCard from "../Components/PeopleCard";
import Paginations from "../Components/Paginations";

const PeoplesPage = () => {
    // Crée un état peoples dans PeoplesPage.jsx
    const [peoples, setPeoples] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [maxPages, setMaxPages] = useState(500);
    
    // Crée une fonction fetchPeoples dans PeoplesPage.jsx
    const fetchPeoples = async () => {
        try {
            const response = await PeoplesService.getPeoples(currentPage);
            setPeoples(response.data.results);
        } catch (error) {
            console.error(error);
        }
    }
    // Crée un useEffect qui appelle la function fetchPeople
    useEffect(() => {
        fetchPeoples();
        window.scrollTo({top: 0, behavior: "instant"})
    }, [currentPage])

    return <>
        <Container fluid className="d-flex flex-column align-items-center gap-3 pt-3">
            <h1>Personnalités</h1>
            {/* Faire un map sur l'état peoples et affiche le nom pour chaque People */}
            <div className="d-flex flex-wrap gap-3 justify-content-center">
                {peoples.map((people) => {
                    return <PeopleCard people={people} key={people.id} />
                })}
            </div>
            <Paginations currentPage={currentPage} setCurrentPage={setCurrentPage} maxPages={maxPages}/>
        </Container>
    </>;
}

export default PeoplesPage;