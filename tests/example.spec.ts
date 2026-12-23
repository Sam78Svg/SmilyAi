import {test} from '@playwright/test';

test('get started' ,async({page})=>{
    await page.goto('http://localhost:5173/login');

    await page.getByRole('textbox', { name: 'Email' }).fill('test@example.com');
    await page.getByRole('textbox', { name: 'Password' }).fill('Password@123');
    await page.getByRole('button', { name: 'log in' }).click();

})

