function Exp(){
    while (animals < crops){
        //Start of hour
        const newRow = document.createElement("tr");
        const HourCell = document.createElement("td");
        const AnimalCell = document.createElement("td");
        const CropsCell = document.createElement("td");

        //End of hour
        const newRowEnd = document.createElement("tr");
        const HourCellEnd = document.createElement("td");
        const AnimalCellEnd = document.createElement("td");
        const CropsCellEnd = document.createElement("td");

        //Inserting start of hour data
        HourCell.textContent = " Beginning of hour " + hour;
        AnimalCell.textContent = animals;
        CropsCell.textContent = crops;


        //Appending start hour data to table
        newRow.appendChild(HourCell);
        newRow.appendChild(AnimalCell);
        newRow.appendChild(CropsCell);
        AnimalTable.appendChild(newRow);

        //Simulation of animals and crops
        crops -= animals;
        crops += 4000;
        animals += animals;
        hour ++;

        //Inserting end of hour data
        HourCellEnd.textContent = "End of hour " + (hour - 1);
        AnimalCellEnd.textContent = animals;
        CropsCellEnd.textContent = crops;

        //Appending end hour data to table
        newRowEnd.appendChild(HourCellEnd);
        newRowEnd.appendChild(AnimalCellEnd);
        newRowEnd.appendChild(CropsCellEnd);
        AnimalTable.appendChild(newRowEnd);

    }

    //Final conclusion
    conclusion.textContent = "Simulation ended at the during hour: " + (hour) + " | Animals: " + animals + " | Crops: " + crops;
}