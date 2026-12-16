import { expect } from "@playwright/test";

export class HomePage
{

    linkNewlead = "//a[text()='New Lead']";


    page: any;

    constructor(page: any) {
        this.page = page;
    }

    async navigateToNewLeadPage() {
        await this.page.locator(this.linkNewlead).click();
    }

    async verifyLogout() {
        await expect(await this.page.locator("//a[text()='Logout']")).toBeVisible();
    }

     async verifyLogout111() {
        await expect(await this.page.locator("//a[text()='Logout']")).toBeVisible();
    }

   async verifyLogout222() {
        await expect(await this.page.locator("//a[text()='Logout']")).toBeVisible();
    }

   

}