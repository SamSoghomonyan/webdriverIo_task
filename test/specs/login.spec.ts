import LoginPage from "../pageobjects/login.page.ts";
import RegisterPage from '../pageobjects/registr.page.ts'
import { validUserData } from '../../Const.ts'

describe('Login Tests', () => {

  beforeEach(async () => {
    await LoginPage.navigateToLogin();
  });

  it('Should successfully login with registered valid credentials', async () => {
    await RegisterPage.navigateToRegister();
    await RegisterPage.register(validUserData);

    await LoginPage.navigateToLogin();
    await LoginPage.login(validUserData.email, validUserData.password);

    await expect(browser).toHaveUrl(expect.stringMatching(/.*\/auth\/login/));
  });

  it('Should display error for invalid credentials', async () => {
    await LoginPage.login('non_existing_user@example.com', 'WrongPassword123!');

    await LoginPage.expectLoginError('Invalid email or password');
  });

  it('Should display validation error for invalid email format', async () => {
    await LoginPage.login('invalid-email-format', 'SomePassword123!');

    await LoginPage.expectEmailError('Email format is invalid');
  });

  it('Should display validation error when submitting empty fields', async () => {
    await LoginPage.login('', '');

    await LoginPage.expectEmailError('Email is required');
  });

});