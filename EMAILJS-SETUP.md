# Connect the contact form to your inbox with EmailJS

Your email: **nabzcreate@gmail.com**
Time needed: about 10 minutes. Free plan: 200 requests/month and 2 templates (you need exactly 2).
You will collect 4 things (Public Key, Service ID, Template ID x2) and paste them into `content.js` at the end.

---

## Step 1: Create the account
1. Go to https://www.emailjs.com and press **Sign Up**. Confirm your email.

## Step 2: Connect Gmail (this gives you the Service ID)
1. In the left menu open **Email Services** → **Add New Service** → choose **Gmail**.
2. Press **Connect Account** and sign in with **nabzcreate@gmail.com**. Allow the permissions.
3. Press **Create Service**.
4. Copy the **Service ID** (looks like `service_abc123x`). Write it down.

## Step 3: Template 1, the message you receive
Left menu → **Email Templates** → **Create New Template**. Fill the fields exactly like this
(copy and paste each one, including the double curly braces):

| Field | What to write |
|---|---|
| Template name (Settings tab) | Portfolio message |
| To Email | nabzcreate@gmail.com |
| From Name | {{from_name}} |
| Reply To | {{reply_to}} |
| Subject | {{subject}} |

**Content** (paste this in the big message box):
```
You have a new message from your portfolio website.

Name: {{from_name}}
Email: {{from_email}}
Needs: {{topic}}

Message:
{{message}}
```
Press **Save**, then copy the **Template ID** (looks like `template_abc123x`). This is your **templateId**.

## Step 4: Template 2, the automatic thank-you to your visitor
**Create New Template** again:

| Field | What to write |
|---|---|
| Template name | Auto reply |
| To Email | {{to_email}} |
| From Name | NABZ (Nabil Al Fata) |
| Reply To | nabzcreate@gmail.com |
| Subject | Thanks for reaching out, {{to_name}}! / Terima kasih, {{to_name}}! |

**Content:**
```
Hi {{to_name}},

Thank you for contacting me about "{{topic}}". I received your message and will reply as soon as I can.

Your message:
{{message}}

Best regards,
Nabil Al Fata (NABZ)

---

Halo {{to_name}},

Terima kasih sudah menghubungi saya mengenai "{{topic}}". Pesan Anda sudah saya terima dan akan segera saya balas.

Pesan Anda:
{{message}}

Salam hangat,
Nabil Al Fata (NABZ)
```
Press **Save**, then copy this second **Template ID**. This is your **autoReplyTemplateId**.

## Step 5: Get your Public Key
Left menu → **Account** → **General** → copy the **Public Key**.

## Step 6: Paste the 4 values into content.js
Open `content.js`, find `emailjs:` and fill it in (keep the quotes):
```js
emailjs: {
  publicKey: "YOUR_PUBLIC_KEY",
  serviceId: "service_abc123x",
  templateId: "template_abc123x",          // Template 1 (message to you)
  autoReplyTemplateId: "template_def456y", // Template 2 (thank-you to visitor)
},
```
Save. Done.

## Step 7: Test it
1. Upload the site (Netlify, Vercel, GitHub Pages...) or run it with a local server (VS Code "Live Server").
   Opening `index.html` by double-clicking can be blocked by the browser.
2. Fill in the form with your own second email address and press **Send message**.
3. You should see "Thank you! Your message was sent." and get 2 emails: the message in nabzcreate@gmail.com
   and the thank-you in the address you typed. Check **Spam** the first time.

## If something goes wrong
- **Form still opens my email app:** one of the three main keys in `content.js` is empty or has a typo.
- **"Sorry, that did not go through":** check the 3 IDs and the Public Key for typos or extra spaces; make sure the Gmail service is connected.
- **No email arrives:** look in Spam; in EmailJS open the **Email History** page to see if it was sent.
- **Variables show as {{something}} in the email:** the name inside the braces is spelled differently. Copy them exactly as above.
- The Public Key is visible in your site's code (this is normal for EmailJS). The form has a hidden spam trap, and you can also check the Security settings in your EmailJS account.
