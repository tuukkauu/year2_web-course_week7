if (require.main === module) {
    let result = addOne("John Smith", {"message": "Great session on React components! I found the examples very helpful."}, 4);
    console.log(result);



    // rest of the tests here
   }

let feedbackArray = [];
let currentId = 1;


function getAll() {
    return feedbackArray;
}


function findById(id) {
    const feedbackId = Number(id);
    const feedback = feedbackArray.find (item => item.id === feedbackId);
    return feedback || false;
}
console.log("Find by id:", findById(1));


const addOne = (sender, message, rating) => {
    if (!sender || !message || !rating) {
        return false;
      }

      const newFeedback = {
        id: currentId++,
        sender,
        message,
        rating
      };

    feedbackArray.push(newFeedback);
    return newFeedback;
}

function findById (id) {
    const feedback = feedbackArray.find((item) => item.id == id);
    if (feedback) {
      return feedback;
    } else {
      return false;
    }
  }
  console.log("Find by id:", findById(1));

  function updateOneById(id, updatedData) {
    const feedback = findById(id);
    if (feedback) {
        if (updatedData.item) feedback.item = updatedData.item;
        if (updatedData.completed !== undefined) feedback.completed = updatedData.completed;
        if (updatedData.dueDate) feedback.dueDate = updatedData.dueDate;
    }
    return feedback || false;
}

function deleteOneById(id) {
    const feedback = findById(id);
    if (feedback) {
        const initialLength = feedbackArray.length;
        feedbackArray = feedbackArray.filter(feedback => feedback.id !== Number(id));
        return feedbackArray.length < initialLength;
    }
    return false;
}


  const feedback = {
    getAll,
    addOne,
    findById,
    updateOneById,
    deleteOneById
};

module.exports = feedback;
