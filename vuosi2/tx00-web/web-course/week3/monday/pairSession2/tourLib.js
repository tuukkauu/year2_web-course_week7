if (require.main === module) {
    let result = addOne("7 Days Tour"," Join us for the Best of Helsinki!","https://www.course-api.com/images/tours/tour-x.jpeg", "1,495");
    console.log(result);
    //console.log("getAll called:", getAll());
    //console.log("findById called:", findById(1));
    // rest of the tests here
   }

let toursArray = [];
let currentId = 1;

function getAllTours() {
    return toursArray;
}


function createTour(name, info, image, price) {
    if(!name || !info || !image || !price) {
        return false;
    }

    const newTour = {
        id: currentId++,
        name,
        info,
        image,
        price
      };

    toursArray.push(newTour);
    return newTour;
}

function findById(id) {
    const tourId = Number(id);
    const tour = toursArray.find (item => item.id === tourId);
    return tour || false;
}

function updateOneById(id, updatedData) {
    const tour = findById(id);
    if (tour) {
        if (updatedData.item) tour.item = updatedData.item;
        if (updatedData.completed !== undefined) tour.completed = updatedData.completed;
        if (updatedData.dueDate) tour.dueDate = updatedData.dueDate;
    }
    return tour || false;
}

function deleteOneById(id) {
    const tour = findById(id);
    if (tour) {
        const initialLength = toursArray.length;
        toursArray = toursArray.filter(tour => tour.id !== Number(id));
        return toursArray.length < initialLength;
    }
}

const feedback = {
    getAllTours,
    createTour,
    findById,
    updateOneById,
    deleteOneById
};

module.exports = feedback;
