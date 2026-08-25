import { $ } from '@wdio/globals';
import Page from './page';

class LoginPage extends Page {
  private get signInNavButton() {
    return $('[data-test="nav-sign-in"]');
  }

  private get emailInput() {
    return $('[data-test="email"]');
  }

  private get passwordInput() {
    return $('[data-test="password"]');
  }

  private get submitButton() {
    return $('[data-test="login-submit"]');
  }

  public get emailError() {
    return $('[data-test="email-error"]');
  }

  public get passwordError() {
    return $('[data-test="password-error"]');
  }

  public get loginError() {
    return $('[data-test="login-error"]');
  }

  public async navigateToLogin() {
    await super.open();
    await this.signInNavButton.click();
  }

  public async login(email?: string, password?: string) {
    if (email) await this.emailInput.setValue(email);
    if (password) await this.passwordInput.setValue(password);
    await this.submitButton.click();
  }

  public async expectEmailError(expectedText: string) {
    await expect(this.emailError).toHaveText(expectedText);
  }

  public async expectLoginError(expectedText: string) {
    await expect(this.loginError).toHaveText(expectedText);
  }
}

export default new LoginPage();