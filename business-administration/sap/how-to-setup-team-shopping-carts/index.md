---
title: Set up team shopping carts
description: Configure SAP team shopping carts so a substitute can view selected carts.
canonical_url: https://vbc-it.github.io/docs.vbc.ac.at/business-administration/sap/how-to-setup-team-shopping-carts/
markdown_url: https://vbc-it.github.io/docs.vbc.ac.at/business-administration/sap/how-to-setup-team-shopping-carts/index.md
last_updated: '2026-11-25'
section: Business administration
audience:
- business-software-users
tags:
- configuration
- workflow
- business-process
- requires-approval
status: current
---

# Set up team shopping carts

A team shopping cart lets your purchasing substitute see the shopping carts you share with them. To use this function, you set up the substitute in your personalization settings and then share each cart.

Select a screenshot to open it at full size. The screenshots show an example from the SAP test system: user **X00000RE03** makes user **X00000RE01** their purchasing substitute.

## Add a purchasing substitute

1. In **myGBS**, select **General** \> **Personalization**.
2. Click **Add Line** and enter the substitute's **User ID**, the **Start Date**, and the **End Date**.
3. Under **Substitute for**, select **Team Purchasing**.
4. Click **Check** to validate the data.
5. If there is no error, click **Save**.

[![myGBS Personalization page in edit mode with substitute user ID X00000RE01, Team Purchasing selected, and validity dates](<https://vbc-it.github.io/docs.vbc.ac.at/business-administration/sap/assets/how-to-setup-team-shopping-carts/Legacy-image.png>)](<https://vbc-it.github.io/docs.vbc.ac.at/business-administration/sap/assets/how-to-setup-team-shopping-carts/Legacy-image.png>)

Figure 1: Add the substitute in myGBS Personalization

After you save, the substitute appears under **I am substituted by**.

[![myGBS Personalization page in display mode listing X00000RE01 under I am substituted by](<https://vbc-it.github.io/docs.vbc.ac.at/business-administration/sap/assets/how-to-setup-team-shopping-carts/Legacy-image-2.png>)](<https://vbc-it.github.io/docs.vbc.ac.at/business-administration/sap/assets/how-to-setup-team-shopping-carts/Legacy-image-2.png>)

Figure 2: The saved substitution under "I am substituted by"

## Check the substitute's view

In the substitute's own **Personalization** settings, your user ID now appears under **I am substitute of**.

[![I am substitute of table listing user X00000RE03 with Team Purchasing selected](<https://vbc-it.github.io/docs.vbc.ac.at/business-administration/sap/assets/how-to-setup-team-shopping-carts/Legacy-image-3.png>)](<https://vbc-it.github.io/docs.vbc.ac.at/business-administration/sap/assets/how-to-setup-team-shopping-carts/Legacy-image-3.png>)

Figure 3: The substitute sees your user ID under "I am substitute of"

## Share a shopping cart

Only carts that you explicitly share are visible to your substitute.

1. Open or create the shopping cart.
2. Under **General Data**, select **Make available to my purchasing substitutes**.
3. Save or order the shopping cart.

[![Create Shopping Cart page for cart 10000001 with Make available to my purchasing substitutes selected](<https://vbc-it.github.io/docs.vbc.ac.at/business-administration/sap/assets/how-to-setup-team-shopping-carts/Legacy-image-4.png>)](<https://vbc-it.github.io/docs.vbc.ac.at/business-administration/sap/assets/how-to-setup-team-shopping-carts/Legacy-image-4.png>)

Figure 4: Share a shopping cart with your purchasing substitutes

## View team shopping carts

Your substitute can now open the **Team Carts last 30 days** tab on their myGBS home page to see the shared carts.

[![myGBS home page with the Team Carts last 30 days tab listing shopping cart 10000001](<https://vbc-it.github.io/docs.vbc.ac.at/business-administration/sap/assets/how-to-setup-team-shopping-carts/Legacy-image-5.png>)](<https://vbc-it.github.io/docs.vbc.ac.at/business-administration/sap/assets/how-to-setup-team-shopping-carts/Legacy-image-5.png>)

Figure 5: Shared carts on the "Team Carts last 30 days" tab
