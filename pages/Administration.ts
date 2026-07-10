import { Page, expect } from '@playwright/test';

export class AdministrationPage {
  readonly page: Page; 
  constructor(page: Page) {
    this.page = page;
  }

    // Locators
    AdminMenu = () => this.page.getByText('Administration', { exact: true });
    usersMenu = () => this.page.locator('a').filter({ hasText: 'Users' });
    Emailinput = () => this.page.getByPlaceholder('Email');
    Firstnameinput = () => this.page.getByPlaceholder('First Name');
    surnameinput = () => this.page.getByPlaceholder('Surname');
    Genderdropdown = () => this.page.locator("//select[@name='Gender']");
    cellnumberinput = () => this.page.getByPlaceholder('Cell No', { exact: true });


    async adminMenuClick() {
      await this.AdminMenu().hover({timeout: 3000});
      //await this.AdminMenu().click();
    }

    async usersMenuClick() {
      //await this.usersMenu().click({timeout: 3000});
      //await this.usersMenu().waitFor({ state: 'visible' });
      await this.usersMenu().click({timeout: 3000});
    }

    async enterEmail(email: string) {
      await this.Emailinput().fill(email);
    }

    async enterFirstname(firstname: string) {
      await this.Firstnameinput().fill(firstname);
    }

    async entersurname(surname: string) {
      await this.surnameinput().fill(surname);
    }

    async selectGender(gender: string) {
      await this.Genderdropdown().selectOption(gender);
    }

    async enterCellNumber(cellNumber: string) {
      await this.cellnumberinput().fill(cellNumber);
    }


    async adminmenu(email: string, firstname: string, surname: string, gender: string, cellNumber: string) {
      await this.adminMenuClick();
      await this.usersMenu().click();
      await this.enterEmail(email);
      await this.enterFirstname(firstname);
      await this.entersurname(surname);
      await this.selectGender(gender);
      await this.enterCellNumber(cellNumber);
    }

}