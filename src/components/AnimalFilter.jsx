import React from 'react';

const AnimalFilter = () => {
    const animals = ["Cat", "Dog", "Elephant", "Cow", "Eagle"];

    const filteredAnimals = animals.filter(animal => animal.startsWith("E"));

    return (
        <ul>
            {filteredAnimals.map(animal => (
                <li key={animal}>{animal}</li>
            ))}
        </ul>
    );
};

export default AnimalFilter;