const mongoose = require("mongoose");
const supertest = require("supertest");
const app = require("../app");
const api = supertest(app);
const User = require("../models/userModel");
const Workout = require("../models/workoutModel");
const workouts = require("./data/workouts.js");

let token = null;
let workoutId = null; // Tämä määritellään globaalisti

beforeAll(async () => {
  await User.deleteMany({});
  const result = await api
    .post("/api/user/signup")
    .send({ email: "mattiv@matti.fi", password: "R3g5T7#gh" });
  token = result.body.token;
});

describe("when there is initially some workouts saved", () => {
  beforeEach(async () => {
    await Workout.deleteMany({});
    // Lisätään yksi workout ja tallennetaan sen ID
    const res = await api
      .post("/api/workouts")
      .set("Authorization", `bearer ${token}`)
      .send(workouts[0]);
    workoutId = res.body._id; // nyt voidaan käyttää muissa testeissä
  });

  test("Workouts are returned as json", async () => {
    await api
      .get("/api/workouts")
      .set("Authorization", `bearer ${token}`)
      .expect(200)
      .expect("Content-Type", /application\/json/);
  });

  test("New workout added successfully", async () => {
    const newWorkout = {
      title: "testworkout",
      reps: 10,
      load: 100,
    };
    await api
      .post("/api/workouts")
      .set("Authorization", `bearer ${token}`)
      .send(newWorkout)
      .expect(201);
  });

  test("Update workout", async () => {
    const updateWorkout = {
      title: "updated workout",
      reps: 15,
      load: 90,
    };
    await api
      .patch(`/api/workouts/${workoutId}`)
      .set("Authorization", `bearer ${token}`)
      .send(updateWorkout)
      .expect(200);
  });

  test("Delete workout", async () => {
    await api
      .delete(`/api/workouts/${workoutId}`)
      .set("Authorization", `bearer ${token}`)
      .expect(200);
  });
});

afterAll(async () => {
  await mongoose.connection.close();
});
