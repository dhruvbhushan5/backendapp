require('dotenv').config()
const express = require('express')
const app = express()
// const port = 3000

const githubdata  = 
    {
  "login": "Hitesh",
  "id": 122959,
  "node_id": "MDQ6VXNlcjEyMjk1OQ==",
  "avatar_url": "https://avatars.githubusercontent.com/u/122959?v=4",
  "gravatar_id": "",
  "url": "https://api.github.com/users/Hitesh",
  "html_url": "https://github.com/Hitesh",
  "followers_url": "https://api.github.com/users/Hitesh/followers",
  "following_url": "https://api.github.com/users/Hitesh/following{/other_user}",
  "gists_url": "https://api.github.com/users/Hitesh/gists{/gist_id}",
  "starred_url": "https://api.github.com/users/Hitesh/starred{/owner}{/repo}",
  "subscriptions_url": "https://api.github.com/users/Hitesh/subscriptions",
  "organizations_url": "https://api.github.com/users/Hitesh/orgs",
  "repos_url": "https://api.github.com/users/Hitesh/repos",
  "events_url": "https://api.github.com/users/Hitesh/events{/privacy}",
  "received_events_url": "https://api.github.com/users/Hitesh/received_events",
  "type": "User",
  "user_view_type": "public",
  "site_admin": false,
  "name": null,
  "company": null,
  "blog": "",
  "location": null,
  "email": null,
  "hireable": null,
  "bio": null,
  "twitter_username": null,
  "public_repos": 2,
  "public_gists": 0,
  "followers": 5,
  "following": 0,
  "created_at": "2009-09-03T19:23:24Z",
  "updated_at": "2026-02-25T08:04:08Z"
}


app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/dhruv',(req, res) =>{
    res.send("hello dhruv")
})

app.get('/login',(req, res)=>{
    res.send('<h1>please login</h1>')
})

app.get('/github', (req, res)=> {
    res.json({githubdata})
})

app.listen(process.env.PORT, () => {
//   console.log(`Example app listening on port ${port}`)
})
