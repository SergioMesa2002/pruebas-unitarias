const UserController = require("./user-controller");
const User = require("./user");

let userController;

beforeEach(() => {
  userController = new UserController();
});

test('add user to userController', () => {    
    let user = new User(1234, "Santiago", "santiago@generation.org");
    userController.add(user);    
    expect(userController.getUsers()).toContain(user);
});

test('remove user to userController', () => {    
    let user = new User(1234, "Santiago", "santiago@generation.org");
    userController.add(user);    
    userController.remove(user);
    expect(userController.users).not.toContain(user);
});

test('add new user not in list', () => {
    let user = new User(5678, "Carlos", "carlos@example.com");
    expect(userController.getUsers()).not.toContain(user);
    userController.add(user);
    expect(userController.getUsers()).toContain(user);
});

test('remove user not in list does nothing', () => {
    let user = new User(9999, "Pepe", "pepe@example.com");
    expect(() => userController.remove(user)).not.toThrow();
    expect(userController.getUsers().length).toBe(0);
});

test('findByEmail returns correct user', () => {
    let user = new User(1111, "Ana", "ana@example.com");
    userController.add(user);
    expect(userController.findByEmail("ana@example.com")).toBe(user);
});

test('findByEmail returns undefined if not found', () => {
    expect(userController.findByEmail("noexiste@example.com")).toBeUndefined();
});

test('findById returns correct user', () => {
    let user = new User(2222, "Luis", "luis@example.com");
    userController.add(user);
    expect(userController.findById(2222)).toBe(user);
});

test('findById returns undefined if not found', () => {
    expect(userController.findById(9999)).toBeUndefined();
});
