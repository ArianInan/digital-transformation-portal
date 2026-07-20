# Digital Transformation Portal

A responsive static portal developed for quick access to four digital platforms:

- UCube
- DCODE
- Dunamis
- SalesXlens

The website can be deployed directly through **Vercel** or **GitHub Pages**. No installation, package manager, or build command is required.

---

## Files You May Need to Edit

### 1. Team Names and Designations

Open:

`EDIT-TEAM-HERE.js`

Update only the names and designations inside the quotation marks.

Example:

```javascript
const TEAM_MEMBERS = {
  leadership: [
    {
      name: "LEADERSHIP MEMBER 1",
      designation: "Designation",
      photo: "team-photos/team-1.png"
    },
    {
      name: "LEADERSHIP MEMBER 2",
      designation: "Designation",
      photo: "team-photos/team-2.png"
    }
  ],

  execution: {
    name: "YOUR NAME",
    designation: "Your Designation",
    photo: "team-photos/team-3.png"
  }
};

## Vercel deployment
1. Upload this folder to a GitHub repository
2. Go to Vercel and import the repository
3. Keep framework preset as **Other**
4. No build command needed
5. Deploy
