# Connect the Google Sheet (about 5 minutes, once)

1. Open <https://sheets.new> and name the sheet, for example **Baby Shah names**. Keep it private.
2. In the sheet, choose **Extensions → Apps Script**.
3. Delete the sample code, paste in everything from [`Code.gs`](Code.gs), and press **Save**.
4. Choose **Deploy → New deployment**. Press the gear next to "Select type" and pick **Web app**. Set:
   - **Execute as:** Me
   - **Who has access:** Anyone
5. Press **Deploy**, then **Authorize access**, and choose your Google account. Google warns that it
   hasn't verified the app, because you have just made it yourself. Choose **Advanced → Go to … → Allow**.
   It only asks for access to this one sheet.
6. Copy the **Web app URL**. It ends in `/exec`.
7. Paste it between the quotes in [`assets/js/config.js`](../assets/js/config.js) and push.

A **Suggestions** tab appears in the sheet the first time someone opens the website.

## Running the list from the sheet

| To do this | Do this in the sheet |
|---|---|
| Hide a name | Type `no` in its **Show** cell |
| Move a name to another Rashi | Change its **Rashi** cell (`Meen`, `Tula`, …) |
| Add a name yourself | Add a row. Leave **Rashi** empty and the site sorts it by its first letter |
| Delete a name | Delete its row |

Changes show up the next time someone opens or refreshes the site.

If you change `Code.gs` later, go to **Deploy → Manage deployments → Edit → New version**. That keeps
the same URL. "New deployment" would create a different one.
