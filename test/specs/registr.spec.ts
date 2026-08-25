import RegisterPage from '../pageobjects/registr.page.ts'
import { validUserData ,invalidEmailData} from '../../Const.ts'

describe('Registration Tests', () => {

  beforeEach(async () => {
    await RegisterPage.navigateToRegister();
  });

  it('Should successfully register a new user with valid data', async () => {
    await RegisterPage.register(validUserData);

    await expect(browser).toHaveUrl('https://practicesoftwaretesting.com/auth/register');

    const pageHeader = await $('h3');
    await expect(pageHeader).toHaveText('Customer registration');
  });

  it('Should display validation errors when submitting empty form', async () => {
    await RegisterPage.submit();

    await expect(RegisterPage.firstNameError).toHaveText(expect.stringContaining('First name is required'));
    await expect(RegisterPage.lastNameError).toHaveText(expect.stringContaining('Last name is required'));
    await expect(RegisterPage.dobError).toHaveText(expect.stringContaining('Date of Birth is required'));
    await expect(RegisterPage.streetError).toHaveText(expect.stringContaining('Street is required'));
    await expect(RegisterPage.houseNumberError).toHaveText(expect.stringContaining('House number is required'));
    await expect(RegisterPage.postalCodeError).toHaveText(expect.stringContaining('Postcode is required'));
    await expect(RegisterPage.cityError).toHaveText(expect.stringContaining('City is required'));
    await expect(RegisterPage.countryError).toHaveText(expect.stringContaining('Country is required'));
    await expect(RegisterPage.phoneError).toHaveText(expect.stringContaining('Phone is required'));
    await expect(RegisterPage.emailError).toHaveText(expect.stringContaining('Email is required'));
    await expect(RegisterPage.passwordError).toHaveText(expect.stringContaining('Password is required'));
  });

  it('Should display error for invalid email format', async () => {
    await RegisterPage.fillForm(invalidEmailData);
    await RegisterPage.submit();

    await expect(RegisterPage.emailError).toHaveText(expect.stringContaining('Email format is invalid'));
  });

});