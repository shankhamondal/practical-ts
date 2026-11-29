let user: {
  name: string;
  role: string;
} = {
  name: "Babu",
  role: "User",
};

switch (user.role) {
  case "Admin":
    console.log(
      `Hello ${user.name} ! You have full access of the application.`,
    );
    break;
  case "Editor":
    console.log(
      `Hello ${user.name} ! You have edit & view only access of the application.`,
    );
    break;
  case "User":
    console.log(
      `Hello ${user.name} ! You have edit & view only access of the application.`,
    );
    break;

  default:
    console.log(
      `Hello ${user.name} ! You don't have any access to the application.`,
    );
    break;
}
