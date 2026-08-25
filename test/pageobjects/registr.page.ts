import { $ } from '@wdio/globals';
import Page from './page';
import RegisterFormData from "../../type.ts"

class RegisterPage extends Page {
  private get signInNavButton() {
    return $('[data-test="nav-sign-in"]');
  }
  private get registerLink() {
    return $('[data-test="register-link"]');
  }

  private get firstNameInput() {
    return $('[data-test="first-name"]');
  }
  private get lastNameInput() {
    return $('[data-test="last-name"]');
  }
  private get dobInput() {
    return $('[data-test="dob"]');
  }
  private get streetInput() {
    return $('[data-test="street"]');
  }
  private get houseNumberInput() {
    return $('[data-test="house_number"]');
  }
  private get postalCodeInput() {
    return $('[data-test="postal_code"]');
  }
  private get cityInput() {
    return $('[data-test="city"]');
  }
  private get stateInput() {
    return $('[data-test="state"]');
  }
  private get countrySelect() {
    return $('[data-test="country"]');
  }
  private get phoneInput() {
    return $('[data-test="phone"]');
  }
  private get emailInput() {
    return $('[data-test="email"]');
  }
  private get passwordInput() {
    return $('[data-test="password"]');
  }
  private get submitButton() {
    return $('[data-test="register-submit"]');
  }

  public get firstNameError() {
    return $('[data-test="first-name-error"]');
  }
  public get lastNameError() {
    return $('[data-test="last-name-error"]');
  }
  public get dobError() {
    return $('[data-test="dob-error"]');
  }
  public get streetError() {
    return $('[data-test="street-error"]');
  }
  public get houseNumberError() {
    return $('[data-test="house_number-error"]');
  }
  public get postalCodeError() {
    return $('[data-test="postal_code-error"]');
  }
  public get cityError() {
    return $('[data-test="city-error"]');
  }
  public get stateError() {
    return $('[data-test="state-error"]');
  }
  public get countryError() {
    return $('[data-test="country-error"]');
  }
  public get phoneError() {
    return $('[data-test="phone-error"]');
  }
  public get emailError() {
    return $('[data-test="email-error"]');
  }
  public get passwordError() {
    return $('[data-test="password-error"]');
  }

  public async navigateToRegister() {
    await super.open();
    await this.signInNavButton.click();
    await this.registerLink.click();
  }

  public async fillForm(data: RegisterFormData) {
    await this.firstNameInput.setValue(data.firstName);
    await this.lastNameInput.setValue(data.lastName);
    await this.dobInput.setValue(data.dob);

    if (data.street) await this.streetInput.setValue(data.street);
    if (data.houseNumber) await this.houseNumberInput.setValue(data.houseNumber);

    await this.postalCodeInput.setValue(data.postalCode);

    if (data.city) await this.cityInput.setValue(data.city);
    if (data.state) await this.stateInput.setValue(data.state);

    await this.countrySelect.selectByAttribute('value', data.country);
    await this.phoneInput.setValue(data.phone);
    await this.emailInput.setValue(data.email);
    await this.passwordInput.setValue(data.password);
  }

  public async submit() {
    await this.submitButton.click();
  }

  public async register(data: RegisterFormData) {
    await this.fillForm(data);
    await this.submit();
  }
}

export default new RegisterPage();