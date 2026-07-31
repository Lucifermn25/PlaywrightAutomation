const {test,expect} = require('@playwright/test');
const { faker } = require('@faker-js/faker');

test.only('practice test', async ({page})=>{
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
const addtoCartButton = page.locator('.w-10');
const addedToCartMessage = page.locator('.toast-message');
const cartButton = page.locator('.btn-custom');
const MycartText = page.locator('div.heading h1');
const CheckoutBtn = page.locator('.totalRow button');
const CCbtn = page.locator('.active');
const CVV = page.locator('.ng-untouched input');
const Shipping = page.locator('.mt-5 input');
const SearchBox = page.locator('.ta-item');
const PlaceOrder = page.locator('.action__submit');
const Orderplaced = page.locator('.hero-primary');
const OrderID = page.locator('.box label');

// Generate fake data once, reuse throughout the test
  const fakeFirstName = faker.person.firstName().slice(0, 12);
  const fakeLastName = faker.person.lastName().slice(0, 12);
  const fakeEmail = faker.internet.email({ firstName: fakeFirstName, lastName: fakeLastName });
  const fakePassword = "Mayur@123"; // keep a fixed password so login step is predictable

await registerText.click();
await expect(RegisterTitle).toHaveText("Register");

await firstName.fill(fakeFirstName);
await lastName.fill(fakeLastName);
await userEmail.fill(fakeEmail);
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
await userEmail.fill(fakeEmail);
await password.fill('Mayur@123');
await loginButton3.click();
await expect(blinkingtext).toHaveText("Get Shortlisted by Recruiters - Take QA Skill Assessments on TechSmartHire");
console.log(await blinkingtext.textContent());
await expect(productTitles.first()).toHaveText("ADIDAS ORIGINAL");
console.log(await productTitles.first().textContent());

await addtoCartButton.nth(0).click();
await expect(addedToCartMessage).toBeVisible();
await cartButton.nth(2).click();
await expect(MycartText).toHaveText("My Cart");
await CheckoutBtn.click();
await expect(CCbtn).toBeVisible();
await CVV.nth(1).fill('252');
await CVV.nth(2).fill(fakeFirstName);
await Shipping.nth(1).pressSequentially('India');
await SearchBox.nth(1).waitFor({ state: 'visible', timeout: 1000 });
await SearchBox.nth(1).click();
await PlaceOrder.click();
await expect(Orderplaced).toHaveText('Thankyou for the order.');

})
