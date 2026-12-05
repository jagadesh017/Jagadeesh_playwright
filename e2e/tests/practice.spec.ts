import {test} from '../fixtures/auth.fixture';
import { PracticePage } from '../pages/practicePage';

test("practice test - select radio button", async ({superUser}) => {
    await superUser.goto("");
    const practicePage = new PracticePage(superUser);

    //select radio button
    await practicePage.selectRadioButton1();

    //select dropdown option
    await practicePage.selectDropdownOption("Option2");

    // auto suggestions
    await practicePage.selectAutoSuggestionOption("ind");

    // new tab and window
    //await practicePage.openNewWindow();
    await practicePage.openNewTab();

    //checkbox
    await practicePage.selectCheckbox1();

    //alert accept
    await practicePage.clickAlertAcceptButton();

    //mouse hover and get the options
    const options = await practicePage.hoverOverButtonAndReturnOptions();
    console.log("options are :" + options);
    await practicePage.hoverOptionButtonAndClickOption("Top");






    })


