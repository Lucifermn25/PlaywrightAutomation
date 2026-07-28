const {test,expect} = require('@playwright/test');

// test('Browser context playwright test', async ({browser})=> //async is necessary for await to work
// {
// //test('First Playwright test', async ()=> as the function is anonymous, we can use arrow function as well to make the code lighter
// //playwright code - ui automation
// //step 1 - open browser
// //await
// //step 2 - enter u/p
// //await > await is necessary to wait for the action to complete before moving to the next step
// //step 3 - click on login button 
//         const context = await browser.newContext();
//         const page = await (context).newPage();
//         await page.goto("https://rahulshettyacademy.com/loginpagePractice/");
// });


test('Page Playwright test', async ({page})=> // .only is used to run only specific test case.
{
        await page.goto("https://rahulshettyacademy.com/loginpagePractice/");
        console.log(await page.title());
        const userName = page.locator('input#username');
        const password = page.locator('input#password');
        const signInButton = page.locator('input#signInBtn');
        const cardTitles = page.locator('.card-body a');
        //css type/fill
        expect(page).toHaveTitle("LoginPage Practise | Rahul Shetty Academy");
        await userName.fill("rahulshttyacademy ");
        await password.fill("Learning@830$3mK2");
        await signInButton.click();
        console.log(await page.locator("[style*='block']").textContent());
        await expect(page.locator("[style*='block']")).toContainText("Incorrect");
        
        //to clear existing text in the input field, we can use fill
        await userName.fill("");
        await password.fill("");
        await userName.fill("rahulshettyacademy");
        await password.fill("");
        await password.fill("Learning@830$3mK2");
        await signInButton.click();
        console.log(await cardTitles.first().textContent());
        console.log(await cardTitles.nth(1).textContent());
        await expect(cardTitles.first()).toHaveText("iphone X");
        await expect(cardTitles.nth(1)).toHaveText("Samsung Note 8");
// here if we comment above 2 lines and execute the below line it will return blank list because 
//playwright will not fetch allTextContents and will only return TextContent
        const allTitles = await cardTitles.allTextContents();
        console.log(allTitles);
});
// this will wait for the network to be idle before moving to the next step. 
//It is used to wait for the page to load completely before moving to the next step.
await page.waitForLoadState('networkidle'); 
//if the above code does not work use the below one instead
await page.locator("[style*='block']").first().waitFor();
// .waitfor() works only for one element so if the locator returns multiple
//then we need to use .first() or .nth() to specify which element we want to wait for.

test.only('Page Playwright test 2', async ({page})=>
{       await page.goto("https://rahulshettyacademy.com/loginpagePractice/");

        const dropdown = page.locator('select.form-control');
        const username = page.locator('#username');
        const password = page.locator('#password');
        const signinBtn = page.locator('input.btn');

        await dropdown.selectOption('consult');
        await page.pause();
        

})

