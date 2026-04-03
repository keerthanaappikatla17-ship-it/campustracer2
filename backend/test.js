const { Builder, By, until } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');

(async function fullTestSuite() {

    let options = new chrome.Options();
    options.addArguments('--no-sandbox');
    options.addArguments('--disable-dev-shm-usage');

    let driver = await new Builder()
        .forBrowser('chrome')
        .setChromeOptions(options)
        .build();

    try {
        // 1. LOST ITEM FLOW
        console.log("Running Lost Item Test...");

        await driver.get('http://localhost:3001');

        let startBtns = await driver.wait(
            until.elementsLocated(By.linkText("Get Started")),
            10000
        );
        await driver.wait(until.elementIsVisible(startBtns[0]), 5000);
        await startBtns[0].click();

        await driver.wait(until.elementLocated(By.id("name")), 10000);

        await driver.findElement(By.id("name")).sendKeys("Laptop");
        await driver.findElement(By.id("description")).sendKeys("Black Dell laptop");
        await driver.findElement(By.id("location")).sendKeys("Library");
        await driver.executeScript(`
            let date = document.getElementById('date');
            date.value = '2026-03-10';
            date.dispatchEvent(new Event('change'));
        `);
        await driver.findElement(By.id("color")).sendKeys("Black");
        await driver.findElement(By.id("brand")).sendKeys("Dell");
        await driver.findElement(By.id("identifiers")).sendKeys("Sticker on back");

        let submit1 = await driver.findElement(By.css("button[type='submit']"));
        await driver.wait(until.elementIsVisible(submit1), 5000);
        await submit1.click();

        await driver.sleep(3000);
        console.log(" Lost Item Test Passed");


        // 2. FOUND ITEM FLOW
        console.log("Running Found Item Test...");

        await driver.get('http://localhost:3001');

        let startBtns2 = await driver.wait(
            until.elementsLocated(By.linkText("Get Started")),
            10000
        );
        await driver.wait(until.elementIsVisible(startBtns2[1]), 5000);
        await startBtns2[1].click();

        await driver.wait(until.elementLocated(By.id("name")), 10000);

        await driver.findElement(By.id("name")).sendKeys("Water Bottle");
        await driver.findElement(By.id("description")).sendKeys("Blue bottle near canteen");

        await driver.findElement(By.id("location")).sendKeys("Canteen");
        await driver.executeScript(`
            let date = document.getElementById('date');
            date.value = '2026-03-18';
            date.dispatchEvent(new Event('change'));
        `);
        await driver.findElement(By.id("color")).sendKeys("Blue");
        await driver.findElement(By.id("brand")).sendKeys("Milton");
        await driver.findElement(By.id("identifiers")).sendKeys("Sticker on cap");

        await driver.findElement(By.id("finderName")).sendKeys("Keerthana");
        await driver.findElement(By.id("finderPhone")).sendKeys("9876543210");
        await driver.findElement(By.id("finderEmail")).sendKeys("keerthana@gmail.com");

        let submit2 = await driver.findElement(By.css("button[type='submit']"));
        await driver.wait(until.elementIsVisible(submit2), 5000);
        await submit2.click();

        await driver.sleep(3000);
        console.log("Found Item Test Passed");

        // 3. CLAIM ITEM FLOW
        console.log("Running Claim Item Test...");

        await driver.get('http://localhost:3001/claim.html');

        await driver.wait(until.elementLocated(By.id("claimerName")), 10000);

        await driver.findElement(By.id("claimerName")).sendKeys("Keerthana");
        await driver.findElement(By.id("claimerPhone")).sendKeys("9876543210");
        await driver.findElement(By.id("claimerEmail")).sendKeys("keethanaa@gmail.com");

        await driver.findElement(By.id("color")).sendKeys("Blue");
        await driver.findElement(By.id("brand")).sendKeys("Asus");
        await driver.findElement(By.id("identifiers")).sendKeys("Scratch on side");
        await driver.findElement(By.id("location")).sendKeys("Canteen");

        let submit3 = await driver.findElement(By.css("button[type='submit']"));
        await driver.wait(until.elementIsVisible(submit3), 5000);
        await submit3.click();

        await driver.sleep(3000);
        console.log("Claim Item Test Passed");


        console.log("ALL TESTS COMPLETED SUCCESSFULLY");

    } catch (err) {
        console.log("Test Failed:", err);
    } finally {
        await driver.quit();
    }

})();