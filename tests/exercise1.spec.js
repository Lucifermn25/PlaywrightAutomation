const {test,expect} = require('@playwright/test');

test.only('practice test', async ({page})=>
{
await page.goto("https://rahulshettyacademy.com/client");
console.log(await page.title());
await expect(page).toHaveTitle("Let's Shop");

const registerText = page.locator('.login-wrapper-footer-text a');
const RegisterTitle = page.locator('.login-section-wrapper h1');
const firstName = page.locator('input#firstName');
const lastName = page.locator('input#lastName');
const loginButton = page.locator('input#login');
const userEmail = page.locator('input#userEmail');
const userNumber = page.locator('input#userMobile');
const optionsButton = page.locator('.custom-select');
const radioButton = page.locator("[type='radio']");
const password = page.locator('input#userPassword');
const confirmPassword = page.locator('input#confirmPassword');
const checkBox = page.locator('[type="checkbox"]');
const registerButton = page.locator('input#login');
const registerSuccessMessage = page.locator('.login-section-wrapper h1');
const loginButton2 = page.locator('.login-section-wrapper button');
const loginButton3 = page.locator('input#login');
const dashboardTitle = page.locator('.left h3');
const productTitles = page.locator('.card-body b');
const blinkingtext = page.locator('.blinkingText');

await registerText.click();
await expect(RegisterTitle).toHaveText("Register");

await firstName.fill("Mayur");
await lastName.fill("Naik");
await userEmail.fill("mayurnaik668@gmail.com");
await userNumber.fill("9876543210");
await optionsButton.click();
await optionsButton.selectOption({label: "Engineer"});
await radioButton.nth(0).click();
await password.fill("Mayur@123");
await confirmPassword.fill("Mayur@123");
await checkBox.click();
await registerButton.click();
await expect(registerSuccessMessage).toHaveText("Account Created Successfully");
await loginButton2.click();
await userEmail.fill('mayurnaik668@gmail.com');
await password.fill('Mayur@123');
await loginButton3.click();
await expect(blinkingtext).toHaveText("Get Shortlisted by Recruiters - Take QA Skill Assessments on TechSmartHire");
console.log(await blinkingtext.textContent());
await expect(productTitles.first()).toHaveText("ADIDAS ORIGINAL");
console.log(await productTitles.first().textContent());







})
