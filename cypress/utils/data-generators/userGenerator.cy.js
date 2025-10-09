import { faker } from "@faker-js/faker/locale/es";
class UserGenerator {
  generateRandomUserUpdateData() {
    return {
      name: faker.firstName(),
      email: faker.internet.email(),
      username: faker.internet.username(),
      password: faker.internet.password(),
    };
  }
}

export default UserGenerator;
