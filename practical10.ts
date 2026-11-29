let user: {
  name: string;
  role: string;
} = {
  name: "Babu",
  role: "Admin",
};

if (user.role === "Admin" || user.role === "Editor" || user.role === "User") {
  if (user.role === "Admin") {
    console.log(
      `Hello ${user.name} ! You have full access of the application.`,
    );
  }
  if (user.role === "Editor") {
    console.log(
      `Hello ${user.name} ! You have edit & view only access of the application.`,
    );
  }
  if (user.role === "User") {
    console.log(
      `Hello ${user.name} ! You have edit & view access of the application.`,
    );
  }
} else {
  console.log(
    `Hello ${user.name} ! You don't have any access to the application`,
  );
}
