import {test,expect} from '@playwright/test'

test('playwright test', async ({page})=>{
    await page.goto('https://www.makemytrip.com/')
    await page.waitForTimeout(2000)
   const link=  page.locator(`li span[data-cy='item-wrapper']`).getByRole('link', {name: 'Visa'})
   console.log(await link.textContent())
    await page.waitForTimeout(2000)

    })
test('print web table', async ({page})=>{
    await page.goto('https://assertqa.com/practice/webtables')
    const rows=  await page.locator('//table//tr').count();
    const column = await page.locator('//table//tr[1]//td').count();

   for( let i=0; i<rows; i++){

        let rowValues: string[] =[];
        for( let j=0; j<column; j++){

          const value =  await page.locator(`//table//tr[${i}]//td[${j}]`).textContent()
            rowValues.push(value?.trim())
            }
        console.log(rowValues.join(" | "))
        }

    })
test.only('stats corner', async ({page})=>{
    await page.goto('https://crex.com/')
    await page.getByRole('link', {name : 'Stats Corner'}).click()
    await page.getByRole('button', {name : 'Apply Filters'}).click()
    await page.locator('label.dropdown div.filter-option-wrap p#In').click()
    const dropdownCount = await page.locator('#In-dropdown p').count();
    for(let i=0; i<dropdownCount; i++){
        const filterList = await page.locator('#In-dropdown p').nth(i).textContent()
        if(filterList?.trim() === 'IPL'){
            await page.locator('#In-dropdown p').nth(i).click()
            await page.waitForTimeout(2000)
            break
            }
        }
    await page.getByRole('button', { name: 'Apply changes' }).click();

    // Wait for the table data cells (beyond just the rank number) to populate
    const rows = page.locator('table tr');
    await expect(rows.nth(1)).not.toHaveText(/^\s*1\s*$/);

    const rowCount = await rows.count();

    for (let i = 1; i < rowCount && i <= 10; i++) {

        const rawText = await rows.nth(i).allTextContents();
        const columns = rawText
            .split(/\n|\t/)
            .map(cell => cell.trim())
            //.filter(cell => cell.length > 0);

        console.log(columns.join(' | '));
    }



})
